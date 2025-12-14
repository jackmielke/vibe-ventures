import React, { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Upload, X, Image, Filter, Trash2, Link2, Loader2 } from 'lucide-react';
import { ShootingStars } from '@/components/ui/shooting-stars';
import { motion, AnimatePresence } from 'framer-motion';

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

interface UploadingFile {
  id: string;
  file: File;
  preview: string;
  progress: number;
  status: 'pending' | 'uploading' | 'done' | 'error';
}

const GalleryManager: React.FC = () => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  
  // Filters
  const [filterResidency, setFilterResidency] = useState<string>('all');
  const [filterTag, setFilterTag] = useState<string>('');
  
  // Drag state
  const [isDragging, setIsDragging] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);
  
  // Upload queue
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);
  const isUploading = uploadingFiles.some(f => f.status === 'uploading' || f.status === 'pending');
  
  // Google Photos import
  const [googlePhotosDialogOpen, setGooglePhotosDialogOpen] = useState(false);
  const [googlePhotosUrl, setGooglePhotosUrl] = useState('');
  const [isImportingGooglePhotos, setIsImportingGooglePhotos] = useState(false);
  const [googlePhotosPreview, setGooglePhotosPreview] = useState<string[]>([]);
  
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchPhotos();
  }, [filterResidency, filterTag]);

  // Paste event listener
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      
      const imageFiles: File[] = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) imageFiles.push(file);
        }
      }
      
      if (imageFiles.length > 0) {
        e.preventDefault();
        handleFilesDropped(imageFiles);
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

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

  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter(prev => prev + 1);
    if (e.dataTransfer.types.includes('Files')) {
      setIsDragging(true);
    }
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragCounter(prev => {
      const newCount = prev - 1;
      if (newCount === 0) {
        setIsDragging(false);
      }
      return newCount;
    });
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    setDragCounter(0);
    
    const files = Array.from(e.dataTransfer.files).filter(f => f.type.startsWith('image/'));
    if (files.length > 0) {
      handleFilesDropped(files);
    }
  }, []);

  const handleFilesDropped = async (files: File[]) => {
    // Create upload items with previews
    const newUploadItems: UploadingFile[] = files.map(file => ({
      id: `${Date.now()}-${Math.random().toString(36).substring(7)}`,
      file,
      preview: URL.createObjectURL(file),
      progress: 0,
      status: 'pending' as const,
    }));

    setUploadingFiles(prev => [...prev, ...newUploadItems]);

    // Start uploading each file
    for (const item of newUploadItems) {
      await uploadSingleFile(item);
    }
  };

  const uploadSingleFile = async (item: UploadingFile) => {
    setUploadingFiles(prev => 
      prev.map(f => f.id === item.id ? { ...f, status: 'uploading' } : f)
    );

    try {
      // Get current user
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        throw new Error('Please log in to upload photos');
      }

      // Get user's internal ID
      const { data: userData } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', user.id)
        .single();

      // Upload to storage
      const fileExt = item.file.name.split('.').pop() || 'jpg';
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `${COMMUNITY_ID}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('gallery-photos')
        .upload(filePath, item.file);

      if (uploadError) throw uploadError;

      // Update progress
      setUploadingFiles(prev => 
        prev.map(f => f.id === item.id ? { ...f, progress: 50 } : f)
      );

      // Get public URL
      const { data: urlData } = supabase.storage
        .from('gallery-photos')
        .getPublicUrl(filePath);

      // Insert into database
      const { error: insertError } = await supabase
        .from('gallery_photos')
        .insert({
          community_id: COMMUNITY_ID,
          uploaded_by: userData?.id || null,
          image_url: urlData.publicUrl,
          title: null,
          description: null,
          residency_name: 'general',
          tags: [],
        });

      if (insertError) throw insertError;

      // Mark as done
      setUploadingFiles(prev => 
        prev.map(f => f.id === item.id ? { ...f, progress: 100, status: 'done' } : f)
      );

      // Remove from queue after a delay
      setTimeout(() => {
        setUploadingFiles(prev => prev.filter(f => f.id !== item.id));
        URL.revokeObjectURL(item.preview);
      }, 1500);

      // Refresh photos
      fetchPhotos();

    } catch (error) {
      console.error('Error uploading photo:', error);
      setUploadingFiles(prev => 
        prev.map(f => f.id === item.id ? { ...f, status: 'error' } : f)
      );
      toast.error(`Failed to upload ${item.file.name}`);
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

  const handleGooglePhotosImport = async () => {
    if (!googlePhotosUrl.trim()) {
      toast.error('Please enter a Google Photos album URL');
      return;
    }

    setIsImportingGooglePhotos(true);
    setGooglePhotosPreview([]);

    try {
      const { data, error } = await supabase.functions.invoke('import-google-photos', {
        body: { albumUrl: googlePhotosUrl.trim() }
      });

      if (error) throw error;
      if (data.error) throw new Error(data.error);

      const imageUrls = data.imageUrls || [];
      if (imageUrls.length === 0) {
        toast.error('No images found in album');
        return;
      }

      setGooglePhotosPreview(imageUrls);
      toast.success(`Found ${imageUrls.length} images. Click Import to add them.`);
    } catch (error) {
      console.error('Error fetching Google Photos:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to fetch album');
    } finally {
      setIsImportingGooglePhotos(false);
    }
  };

  const handleImportGooglePhotosImages = async () => {
    if (googlePhotosPreview.length === 0) return;

    setIsImportingGooglePhotos(true);
    
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('Please log in to import photos');

      const { data: userData } = await supabase
        .from('users')
        .select('id')
        .eq('auth_user_id', user.id)
        .single();

      let successCount = 0;
      let errorCount = 0;

      // Import images in batches
      for (let i = 0; i < googlePhotosPreview.length; i++) {
        const imageUrl = googlePhotosPreview[i];
        
        try {
          // Fetch the image
          const response = await fetch(imageUrl);
          if (!response.ok) throw new Error('Failed to fetch image');
          
          const blob = await response.blob();
          const fileExt = 'jpg';
          const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
          const filePath = `${COMMUNITY_ID}/${fileName}`;

          // Upload to storage
          const { error: uploadError } = await supabase.storage
            .from('gallery-photos')
            .upload(filePath, blob, { contentType: 'image/jpeg' });

          if (uploadError) throw uploadError;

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
              residency_name: 'general',
              tags: ['google-photos-import'],
            });

          successCount++;
          
          // Show progress
          if ((i + 1) % 5 === 0 || i === googlePhotosPreview.length - 1) {
            toast.loading(`Importing ${i + 1}/${googlePhotosPreview.length} photos...`, { id: 'import-progress' });
          }
        } catch (err) {
          console.error('Error importing image:', err);
          errorCount++;
        }
      }

      toast.dismiss('import-progress');
      
      if (successCount > 0) {
        toast.success(`Imported ${successCount} photos${errorCount > 0 ? ` (${errorCount} failed)` : ''}`);
        fetchPhotos();
      } else {
        toast.error('Failed to import any photos');
      }

      setGooglePhotosDialogOpen(false);
      setGooglePhotosUrl('');
      setGooglePhotosPreview([]);
    } catch (error) {
      console.error('Error importing photos:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to import photos');
    } finally {
      setIsImportingGooglePhotos(false);
    }
  };

  const allTags = [...new Set(photos.flatMap(p => p.tags))].sort();

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-black text-white relative"
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <ShootingStars />
      
      {/* Full-page drag overlay */}
      <AnimatePresence>
        {isDragging && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center pointer-events-none"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col items-center gap-6"
            >
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 1.5, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-32 h-32 rounded-2xl border-4 border-dashed border-primary bg-primary/20 flex items-center justify-center"
              >
                <Upload className="w-16 h-16 text-primary" />
              </motion.div>
              <div className="text-center">
                <p className="text-2xl font-bold text-white">Drop photos here</p>
                <p className="text-zinc-300 mt-2">Release to upload instantly</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload progress toast */}
      <AnimatePresence>
        {uploadingFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 50, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-40 bg-zinc-900 border border-zinc-700 rounded-xl p-4 shadow-2xl min-w-[300px] max-w-md"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Upload className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="font-medium text-white">
                  Uploading {uploadingFiles.filter(f => f.status !== 'done').length} photo{uploadingFiles.filter(f => f.status !== 'done').length !== 1 ? 's' : ''}
                </p>
              </div>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {uploadingFiles.slice(0, 12).map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="relative aspect-square rounded overflow-hidden"
                >
                  <img 
                    src={item.preview} 
                    alt="Uploading" 
                    className={`w-full h-full object-cover ${item.status === 'done' ? 'opacity-100' : 'opacity-50'}`}
                  />
                  {item.status === 'uploading' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                  {item.status === 'done' && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute inset-0 flex items-center justify-center bg-green-500/40"
                    >
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </motion.div>
                  )}
                  {item.status === 'error' && (
                    <div className="absolute inset-0 flex items-center justify-center bg-red-500/40">
                      <X className="w-4 h-4 text-white" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="relative z-10 px-6 lg:px-12 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold">Gallery</h1>
            <p className="text-zinc-400 mt-1">
              {photos.length} photos • Drag, drop, or paste to upload
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          <Select value={filterResidency} onValueChange={setFilterResidency}>
            <SelectTrigger className="w-48 bg-zinc-900 border-zinc-700 text-white">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by residency" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-800 border-zinc-700 text-white">
              <SelectItem value="all" className="text-white focus:text-white">All Residencies</SelectItem>
              {RESIDENCIES.map(r => (
                <SelectItem key={r.value} value={r.value} className="text-white focus:text-white">{r.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant="outline"
            onClick={() => setGooglePhotosDialogOpen(true)}
            className="bg-zinc-900 border-zinc-700 text-white hover:bg-zinc-800"
          >
            <Link2 className="w-4 h-4 mr-2" />
            Import from Google Photos
          </Button>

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

        {/* Google Photos Import Dialog */}
        <Dialog open={googlePhotosDialogOpen} onOpenChange={setGooglePhotosDialogOpen}>
          <DialogContent className="bg-zinc-900 border-zinc-700 text-white max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-xl">Import from Google Photos</DialogTitle>
              <DialogDescription className="text-zinc-400">
                Paste a shared Google Photos album URL to import all photos
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="flex gap-2">
                <Input
                  placeholder="https://photos.google.com/share/..."
                  value={googlePhotosUrl}
                  onChange={(e) => setGooglePhotosUrl(e.target.value)}
                  className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
                />
                <Button
                  onClick={handleGooglePhotosImport}
                  disabled={isImportingGooglePhotos || !googlePhotosUrl.trim()}
                >
                  {isImportingGooglePhotos ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    'Fetch'
                  )}
                </Button>
              </div>

              <p className="text-xs text-zinc-500">
                Make sure the album is shared and set to "Anyone with the link can view"
              </p>

              {googlePhotosPreview.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-zinc-300">
                      Found {googlePhotosPreview.length} photos
                    </p>
                    <Button
                      onClick={handleImportGooglePhotosImages}
                      disabled={isImportingGooglePhotos}
                    >
                      {isImportingGooglePhotos ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Importing...
                        </>
                      ) : (
                        <>Import All</>
                      )}
                    </Button>
                  </div>
                  
                  <div className="grid grid-cols-6 gap-2 max-h-64 overflow-y-auto">
                    {googlePhotosPreview.slice(0, 24).map((url, i) => (
                      <div key={i} className="aspect-square rounded overflow-hidden bg-zinc-800">
                        <img src={url} alt="" className="w-full h-full object-cover" />
                      </div>
                    ))}
                    {googlePhotosPreview.length > 24 && (
                      <div className="aspect-square rounded bg-zinc-800 flex items-center justify-center text-zinc-400 text-sm">
                        +{googlePhotosPreview.length - 24}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Photo Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
          </div>
        ) : photos.length === 0 ? (
          <div 
            className="text-center py-20 border-2 border-dashed border-zinc-600 rounded-2xl cursor-pointer hover:border-zinc-400 transition-colors"
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image className="w-16 h-16 mx-auto mb-4 text-zinc-400" />
            </motion.div>
            <p className="text-zinc-300 text-lg">Drop photos here to get started</p>
            <p className="text-zinc-400 text-sm mt-2">or click to browse • paste from clipboard</p>
            <input
              id="file-input"
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files) {
                  handleFilesDropped(Array.from(e.target.files));
                }
              }}
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photos.map((photo, index) => (
              <motion.div 
                key={photo.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.02 }}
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
              </motion.div>
            ))}
          </div>
        )}

        {/* Full Photo Modal */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
              onClick={() => setSelectedPhoto(null)}
            >
              <button 
                className="absolute top-4 right-4 p-2 bg-zinc-800 rounded-full"
                onClick={() => setSelectedPhoto(null)}
              >
                <X className="w-6 h-6" />
              </button>
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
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
                    <p className="text-zinc-300 mt-2">{selectedPhoto.description}</p>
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
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default GalleryManager;
