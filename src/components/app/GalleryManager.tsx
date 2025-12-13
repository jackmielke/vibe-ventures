import React, { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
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
  
  // Upload form
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string>('');
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadDescription, setUploadDescription] = useState('');
  const [uploadResidency, setUploadResidency] = useState('general');
  const [uploadTags, setUploadTags] = useState('');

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
    const file = e.target.files?.[0];
    if (file) {
      setUploadFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!uploadFile) {
      toast.error('Please select an image');
      return;
    }

    setUploading(true);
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

      // Upload to storage
      const fileExt = uploadFile.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${COMMUNITY_ID}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('gallery-photos')
        .upload(filePath, uploadFile);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('gallery-photos')
        .getPublicUrl(filePath);

      // Parse tags
      const tagsArray = uploadTags
        .split(',')
        .map(tag => tag.trim().toLowerCase())
        .filter(tag => tag.length > 0);

      // Insert into database
      const { error: insertError } = await supabase
        .from('gallery_photos')
        .insert({
          community_id: COMMUNITY_ID,
          uploaded_by: userData?.id || null,
          image_url: urlData.publicUrl,
          title: uploadTitle || null,
          description: uploadDescription || null,
          residency_name: uploadResidency,
          tags: tagsArray,
        });

      if (insertError) throw insertError;

      toast.success('Photo uploaded successfully');
      setIsDialogOpen(false);
      resetUploadForm();
      fetchPhotos();
    } catch (error) {
      console.error('Error uploading photo:', error);
      toast.error('Failed to upload photo');
    } finally {
      setUploading(false);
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
    setUploadFile(null);
    setUploadPreview('');
    setUploadTitle('');
    setUploadDescription('');
    setUploadResidency('general');
    setUploadTags('');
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
                {/* File Input */}
                <div 
                  className="border-2 border-dashed border-zinc-600 rounded-lg p-6 text-center cursor-pointer hover:border-white transition-colors"
                  onClick={() => document.getElementById('photo-input')?.click()}
                >
                  {uploadPreview ? (
                    <img src={uploadPreview} alt="Preview" className="max-h-48 mx-auto rounded" />
                  ) : (
                    <div className="flex flex-col items-center gap-2">
                      <Upload className="w-8 h-8 text-zinc-400" />
                      <span className="text-zinc-400">Click to select image</span>
                    </div>
                  )}
                  <input
                    id="photo-input"
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </div>

                <Input
                  placeholder="Title (optional)"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  className="bg-zinc-800 border-zinc-700"
                />

                <Textarea
                  placeholder="Description (optional)"
                  value={uploadDescription}
                  onChange={(e) => setUploadDescription(e.target.value)}
                  className="bg-zinc-800 border-zinc-700"
                />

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
                  placeholder="Tags (comma-separated)"
                  value={uploadTags}
                  onChange={(e) => setUploadTags(e.target.value)}
                  className="bg-zinc-800 border-zinc-700"
                />

                <Button 
                  onClick={handleUpload} 
                  disabled={uploading || !uploadFile}
                  className="w-full border-2 border-white bg-transparent hover:bg-white hover:text-black"
                >
                  {uploading ? 'Uploading...' : 'Upload'}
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
