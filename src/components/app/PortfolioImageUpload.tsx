import React, { useState, useRef, useCallback } from "react";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface PortfolioImageUploadProps {
  value?: string;
  onChange: (url: string) => void;
  placeholder?: string;
}

export const PortfolioImageUpload: React.FC<PortfolioImageUploadProps> = ({
  value,
  onChange,
  placeholder = "Drag and drop an image, or click to upload"
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handlePaste = useCallback((e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (const item of Array.from(items)) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          handleFileUpload(file);
          break;
        }
      }
    }
  }, []);

  const handleFileUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error("Please select an image file");
      return;
    }

    setIsUploading(true);
    
    try {
      const fileExt = file.name.split('.').pop() || 'jpg';
      const fileName = `project-${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
      
      const { data, error } = await supabase.storage
        .from('portfolio-images')
        .upload(fileName, file, {
          contentType: file.type,
        });

      if (error) throw error;

      const { data: { publicUrl } } = supabase.storage
        .from('portfolio-images')
        .getPublicUrl(fileName);

      onChange(publicUrl);
      toast.success("Image uploaded!");
      
    } catch (error) {
      console.error('Upload error:', error);
      toast.error("Failed to upload image. Make sure the portfolio-images bucket exists.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleRemove = () => {
    onChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="space-y-2">
      <div 
        className={`relative border-2 border-dashed rounded-lg transition-colors cursor-pointer ${
          isDragging 
            ? 'border-amber-400 bg-amber-400/10' 
            : 'border-white/20 hover:border-white/40'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
        onPaste={handlePaste}
        tabIndex={0}
      >
        {value ? (
          <div className="relative aspect-video">
            <img 
              src={value} 
              alt="Project preview" 
              className="w-full h-full object-cover rounded-lg"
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
          <div className="p-6 text-center">
            <div className="mx-auto w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mb-3">
              {isUploading ? (
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-amber-400"></div>
              ) : (
                <ImageIcon className="h-6 w-6 text-white/50" />
              )}
            </div>
            <p className="text-sm text-white/70 font-medium">{placeholder}</p>
            <p className="text-xs text-white/40 mt-1">
              Supports: JPG, PNG, GIF, WebP
            </p>
          </div>
        )}
      </div>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />
    </div>
  );
};
