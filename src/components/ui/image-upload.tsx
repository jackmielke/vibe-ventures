import React, { useState, useRef, useCallback } from "react";
import { Upload, X, Crop } from "lucide-react";
import { Button } from "./button";
import { Card } from "./card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface ImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  aspectRatio?: number; // width/height ratio
  maxWidth?: number;
  maxHeight?: number;
  placeholder?: string;
  bucket?: string;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  value,
  onChange,
  aspectRatio = 1,
  maxWidth = 400,
  maxHeight = 400,
  placeholder = "Drag and drop an image or click to upload",
  bucket = "avatars"
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(value || null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    const imageFile = files.find(file => file.type.startsWith('image/'));
    
    if (imageFile) {
      handleFileUpload(imageFile);
    }
  }, []);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileUpload(file);
    }
  }, []);

  const resizeAndCropImage = (file: File): Promise<Blob> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = canvasRef.current!;
        const ctx = canvas.getContext('2d')!;
        
        // Calculate dimensions based on aspect ratio
        let { width, height } = img;
        const imgAspectRatio = width / height;
        
        if (imgAspectRatio > aspectRatio) {
          // Image is wider than target ratio
          width = height * aspectRatio;
        } else {
          // Image is taller than target ratio
          height = width / aspectRatio;
        }
        
        // Set canvas size
        canvas.width = Math.min(width, maxWidth);
        canvas.height = Math.min(height, maxHeight);
        
        // Calculate crop position (center crop)
        const startX = (img.width - width) / 2;
        const startY = (img.height - height) / 2;
        
        // Draw cropped image
        ctx.drawImage(
          img,
          startX, startY, width, height,
          0, 0, canvas.width, canvas.height
        );
        
        canvas.toBlob((blob) => {
          resolve(blob!);
        }, 'image/jpeg', 0.9);
      };
      
      img.src = URL.createObjectURL(file);
    });
  };

  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error("Please select an image file");
      return;
    }

    setIsUploading(true);
    
    try {
      // Resize and crop the image
      const processedBlob = await resizeAndCropImage(file);
      
      // Generate unique filename
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      
      console.log("Uploading to bucket:", bucket);
      console.log("File name:", fileName);
      
      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(bucket)
        .upload(fileName, processedBlob, {
          contentType: 'image/jpeg',
        });

      console.log("Upload result - data:", data);
      console.log("Upload result - error:", error);

      if (error) throw error;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from(bucket)
        .getPublicUrl(fileName);

      setPreview(publicUrl);
      onChange(publicUrl);
      toast.success("Image uploaded successfully!");
      
    } catch (error) {
      console.error('Upload error:', error);
      toast.error("Failed to upload image. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-4">
      <Card 
        className={`relative border-2 border-dashed transition-colors cursor-pointer ${
          isDragging 
            ? 'border-primary bg-primary/10' 
            : 'border-muted-foreground/25 hover:border-primary/50'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <div className="p-6 text-center">
           {preview ? (
             <div 
               className="relative mx-auto"
               style={{
                 width: `min(${maxWidth}px, 100%)`,
                 height: `${maxHeight}px`,
                 maxWidth: '100%'
               }}
             >
               <img 
                 src={preview} 
                 alt="Preview" 
                 className="rounded-lg shadow-md object-cover w-full h-full"
               />
              <Button
                size="sm"
                variant="destructive"
                className="absolute top-2 right-2"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove();
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                {isUploading ? (
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                ) : (
                  <Upload className="h-6 w-6 text-primary" />
                )}
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium">{placeholder}</p>
                <p className="text-xs text-muted-foreground">
                  Supports: JPG, PNG, GIF (max 10MB)
                  {aspectRatio !== 1 && (
                    <span className="block">
                      Aspect ratio: {aspectRatio.toFixed(1)}:1
                    </span>
                  )}
                </p>
              </div>
            </div>
          )}
        </div>
      </Card>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
      
      {/* Hidden canvas for image processing */}
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};