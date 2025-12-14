import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Upload, X, Image, Plus, Filter, Trash2 } from 'lucide-react';
import { ShootingStars } from '@/components/ui/shooting-stars';

const COMMUNITY_ID = '4202857f-13fd-4407-8906-3f8ffe63e510';

const RESIDENCIES = [
  { value: 'patagonia', label: 'Patagonia' },
  { value: 'thailand', label: 'Thailand' },
  { value: 'esmeralda', label: 'Edge Esmeralda' },
  { value: 'san-francisco', label: 'San Francisco' },
  { value: 'general', label: 'General' },
];

interface GalleryPhoto {
  id: string;
  image_url: string;
  title: string | null;
  description: string | null;
  residency_name: string | null;
  tags: string[];
  created_at: string;
  uploaded_by: string | null;
}

const GalleryManager: React.FC = () => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  
  // Filters
  const [filterResidency, setFilterResidency] = useState<string>('all');
  const [filterTag, setFilterTag] = useState<string>('');
  
  // Upload form - now supports multiple files
  const [uploadFiles, setUploadFiles] = useState<File[]>([]);
  const [uploadPreviews, setUploadPreviews] = useState<string[]>([]);
  const [uploadResidency, setUploadResidency] = useState('general');
  const [uploadTags, setUploadTags] = useState('');
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    fetchPhotos();
  }, [filterResidency, filterTag]);

  const fetchPhotos = async () => {
    setLoading(true);
    try {
      let query = supabase
        .from('gallery_photos')
        .select('*')
        .eq('community_id', COMMUNITY_ID)
        .order('created_at', { ascending: false });

      if (filterResidency && filterResidency !== 'all') {
        query = query.eq('residency_name', filterResidency);
      }

      if (filterTag) {
        query = query.contains('tags', [filterTag]);
      }

      const { data, error } = await query;

      if (error) throw error;
      setPhotos(data || []);
    } catch (error) {
      console.error('Error fetching photos:', error);
      toast.error('Failed to load photos');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFilesSelected(Array.from(files));
    }
  };

  const handleFilesSelected = (files: File[]) => {
    const imageFiles = files.filter(f => f.type.startsWith('image/'));
    if (imageFiles.length === 0) {
      toast.error('Please select image files');
      return;
    }
    
    setUploadFiles(prev => [...prev, ...imageFiles]);
    
    // Generate previews
    imageFiles.forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadPreviews(prev => [...prev, reader.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeFile = (index: number) => {
    setUploadFiles(prev => prev.filter((_, i) => i !== index));
    setUploadPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    handleFilesSelected(files);
  };

  const handleUpload = async () => {
    if (uploadFiles.length === 0) {
      toast.error('Please select at least one image');
      return;
    }

    setUploading(true);
    setUploadProgress(0);
    
    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        toast.error('Please log in to upload photos');
        return;
      }

      // Get user's internal ID
      const { data: userData } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', user.id)
        .single();

      // Parse tags
      const tagsArray = uploadTags
        .split(',')
        .map(tag => tag.trim().toLowerCase())
        .filter(tag => tag.length > 0);

      let uploaded = 0;
      
      for (const file of uploadFiles) {
        // Upload to storage
        const fileExt = file.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        const filePath = `${COMMUNITY_ID}/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('gallery-photos')
          .upload(filePath, file);

        if (uploadError) {
          console.error(`Error uploading ${file.name}:`, uploadError);
          continue;
        }

        // Get public URL
        const { data: urlData } = supabase.storage
          .from('gallery-photos')
          .getPublicUrl(filePath);

        // Insert into database
        await supabase
          .from('gallery_photos')
          .insert({
            community_id: COMMUNITY_ID,
            uploaded_by: userData?.id || null,
            image_url: urlData.publicUrl,
            title: null,
            description: null,
            residency_name: uploadResidency,
            tags: tagsArray,
          });

        uploaded++;
        setUploadProgress(Math.round((uploaded / uploadFiles.length) * 100));
      }

      toast.success(`${uploaded} photo${uploaded !== 1 ? 's' : ''} uploaded successfully`);
      setIsDialogOpen(false);
      resetUploadForm();
      fetchPhotos();
    } catch (error) {
      console.error('Error uploading photos:', error);
      toast.error('Failed to upload photos');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (photo: GalleryPhoto) => {
    if (!confirm('Are you sure you want to delete this photo?')) return;

    try {
      // Extract file path from URL
      const urlParts = photo.image_url.split('/gallery-photos/');
      if (urlParts.length > 1) {
        const filePath = urlParts[1];
        await supabase.storage.from('gallery-photos').remove([filePath]);
      }

      const { error } = await supabase
        .from('gallery_photos')
        .delete()
        .eq('id', photo.id);

      if (error) throw error;

      toast.success('Photo deleted');
      fetchPhotos();
    } catch (error) {
      console.error('Error deleting photo:', error);
      toast.error('Failed to delete photo');
    }
  };

  const resetUploadForm = () => {
    setUploadFiles([]);
    setUploadPreviews([]);
    setUploadResidency('general');
    setUploadTags('');
    setUploadProgress(0);
  };

  const allTags = [...new Set(photos.flatMap(p => p.tags))].sort();

  return (
    <div className="min-h-screen bg-black text-white relative">
      <ShootingStars />
      
      <div className="relative z-10 px-6 lg:px-12 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Gallery</h1>
            <p className="text-muted-foreground mt-1">
              {photos.length} photos
            </p>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 border-2 border-white bg-transparent hover:bg-white hover:text-black">
                <Plus className="w-4 h-4" />
                Upload Photo
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-zinc-900 border-2 border-white text-white max-w-md">
              <DialogHeader>
                <DialogTitle>Upload Photo</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-4">
                {/* Drag and Drop Zone */}
                <div 
                  className={`border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
                    isDragging 
                      ? 'border-primary bg-primary/10' 
                      : 'border-zinc-600 hover:border-white'
                  }`}
                  onClick={() => document.getElementById('photo-input')?.click()}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                >
                  {uploadPreviews.length > 0 ? (
                    <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                      {uploadPreviews.map((preview, index) => (
                        <div key={index} className="relative group">
                          <img src={preview} alt={`Preview ${index + 1}`} className="w-full h-20 object-cover rounded" />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              removeFile(index);
                            }}
                            className="absolute top-1 right-1 p-1 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="w-8 h-8 text-zinc-400" />
                      <span className="text-zinc-400">Drag & drop images or click to select</span>
                      <span className="text-zinc-500 text-sm">Multiple files supported</span>
                    </div>
                  )}
                  <input
                    id="photo-input"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>

                {uploadFiles.length > 0 && (
                  <p className="text-sm text-zinc-400 text-center">
                    {uploadFiles.length} file{uploadFiles.length !== 1 ? 's' : ''} selected
                  </p>
                )}

                <Select value={uploadResidency} onValueChange={setUploadResidency}>
                  <SelectTrigger className="bg-zinc-800 border-zinc-700">
                    <SelectValue placeholder="Select residency" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-800 border-zinc-700">
                    {RESIDENCIES.map(r => (
                      <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Input
                  placeholder="Tags (comma-separated, applies to all)"
                  value={uploadTags}
                  onChange={(e) => setUploadTags(e.target.value)}
                  className="bg-zinc-800 border-zinc-700"
                />

                {uploading && uploadProgress > 0 && (
                  <div className="w-full bg-zinc-700 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all" 
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                )}

                <Button 
                  onClick={handleUpload} 
                  disabled={uploading || uploadFiles.length === 0}
                  className="w-full border-2 border-white bg-transparent hover:bg-white hover:text-black"
                >
                  {uploading ? `Uploading... ${uploadProgress}%` : `Upload ${uploadFiles.length} Photo${uploadFiles.length !== 1 ? 's' : ''}`}
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-6">
          <Select value={filterResidency} onValueChange={setFilterResidency}>
            <SelectTrigger className="w-48 bg-zinc-900 border-zinc-700">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by residency" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-800 border-zinc-700">
              <SelectItem value="all">All Residencies</SelectItem>
              {RESIDENCIES.map(r => (
                <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {allTags.slice(0, 10).map(tag => (
                <Badge
                  key={tag}
                  variant={filterTag === tag ? 'default' : 'outline'}
                  className="cursor-pointer"
                  onClick={() => setFilterTag(filterTag === tag ? '' : tag)}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </div>

        {/* Photo Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        ) : photos.length === 0 ? (
          <div className="text-center py-20">
            <Image className="w-16 h-16 mx-auto mb-4 text-zinc-600" />
            <p className="text-zinc-400">No photos yet. Upload your first photo!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map(photo => (
              <div 
                key={photo.id} 
                className="group relative aspect-square rounded-lg overflow-hidden border-2 border-zinc-800 hover:border-white transition-colors cursor-pointer"
                onClick={() => setSelectedPhoto(photo)}
              >
                <img 
                  src={photo.image_url} 
                  alt={photo.title || 'Gallery photo'} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                  {photo.title && (
                    <p className="text-sm font-medium truncate">{photo.title}</p>
                  )}
                  {photo.residency_name && (
                    <Badge variant="outline" className="w-fit mt-1 text-xs">
                      {RESIDENCIES.find(r => r.value === photo.residency_name)?.label || photo.residency_name}
                    </Badge>
                  )}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(photo);
                  }}
                  className="absolute top-2 right-2 p-1.5 bg-red-600 rounded opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Full Photo Modal */}
        {selectedPhoto && (
          <div 
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedPhoto(null)}
          >
            <button 
              className="absolute top-4 right-4 p-2 bg-zinc-800 rounded-full"
              onClick={() => setSelectedPhoto(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <div 
              className="max-w-4xl max-h-[90vh] overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedPhoto.image_url} 
                alt={selectedPhoto.title || 'Gallery photo'}
                className="max-w-full max-h-[70vh] object-contain mx-auto rounded-lg"
              />
              <div className="mt-4 text-center">
                {selectedPhoto.title && (
                  <h3 className="text-xl font-bold">{selectedPhoto.title}</h3>
                )}
                {selectedPhoto.description && (
                  <p className="text-zinc-400 mt-2">{selectedPhoto.description}</p>
                )}
                <div className="flex flex-wrap gap-2 justify-center mt-3">
                  {selectedPhoto.residency_name && (
                    <Badge variant="outline">
                      {RESIDENCIES.find(r => r.value === selectedPhoto.residency_name)?.label}
                    </Badge>
                  )}
                  {selectedPhoto.tags.map(tag => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GalleryManager;
