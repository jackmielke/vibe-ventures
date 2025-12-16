import React, { useState, useEffect, useCallback, useRef } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Upload, X, Image, Filter, Trash2, Play, Eye, EyeOff, ChevronLeft, ChevronRight, GripVertical } from 'lucide-react';
import { ShootingStars } from '@/components/ui/shooting-stars';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  rectSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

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
  is_visible: boolean;
  display_order: number;
}

interface UploadingFile {
  id: string;
  file: File;
  preview: string;
  progress: number;
  status: 'pending' | 'uploading' | 'done' | 'error';
}

// Sortable photo item component
interface SortablePhotoProps {
  photo: GalleryPhoto;
  index: number;
  isVideoFile: (url: string) => boolean;
  onSelect: (photo: GalleryPhoto) => void;
  onToggleVisibility: (photo: GalleryPhoto, e: React.MouseEvent) => void;
  onDelete: (photo: GalleryPhoto) => void;
  isDragOverlay?: boolean;
}

const SortablePhoto: React.FC<SortablePhotoProps> = ({
  photo,
  index,
  isVideoFile,
  onSelect,
  onToggleVisibility,
  onDelete,
  isDragOverlay = false,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: photo.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition: transition || 'transform 200ms cubic-bezier(0.25, 1, 0.5, 1)',
  };

  // When this item is being dragged, show a placeholder
  if (isDragging && !isDragOverlay) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="aspect-square rounded-lg border-2 border-dashed border-primary/50 bg-primary/10"
      />
    );
  }

  return (
    <motion.div
      ref={!isDragOverlay ? setNodeRef : undefined}
      style={!isDragOverlay ? style : undefined}
      initial={isDragOverlay ? false : { opacity: 0, scale: 0.9 }}
      animate={isDragOverlay ? false : { opacity: 1, scale: 1 }}
      transition={{ delay: isDragOverlay ? 0 : index * 0.02 }}
      className={`group relative aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200 ${
        photo.is_visible ? 'border-zinc-800 hover:border-white' : 'border-zinc-800/50 opacity-60'
      } ${isDragOverlay ? 'shadow-2xl shadow-black/50 scale-105 ring-2 ring-primary cursor-grabbing' : ''}`}
    >
      {/* Drag handle - only show when not overlay */}
      {!isDragOverlay && (
        <div
          {...attributes}
          {...listeners}
          className="absolute top-2 left-2 z-10 p-1.5 bg-black/60 rounded cursor-grab active:cursor-grabbing opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <GripVertical className="w-4 h-4 text-white" />
        </div>
      )}

      {/* Clickable content area */}
      <div 
        className={`w-full h-full ${isDragOverlay ? '' : 'cursor-pointer'}`}
        onClick={() => !isDragOverlay && onSelect(photo)}
      >
        {isVideoFile(photo.image_url) ? (
          <div className="w-full h-full bg-zinc-900 flex items-center justify-center relative">
            <video 
              src={photo.image_url}
              className="w-full h-full object-cover"
              muted
              preload="metadata"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-12 h-12 bg-black/60 rounded-full flex items-center justify-center">
                <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
              </div>
            </div>
          </div>
        ) : (
          <img 
            src={photo.image_url} 
            alt={photo.title || 'Gallery photo'} 
            className="w-full h-full object-cover"
          />
        )}
        {!isDragOverlay && (
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3 pointer-events-none">
            {photo.title && (
              <p className="text-sm font-medium truncate">{photo.title}</p>
            )}
            {photo.residency_name && (
              <Badge variant="outline" className="w-fit mt-1 text-xs text-zinc-200 border-zinc-600">
                {RESIDENCIES.find(r => r.value === photo.residency_name)?.label || photo.residency_name}
              </Badge>
            )}
          </div>
        )}
      </div>

      {/* Action buttons - only show when not overlay */}
      {!isDragOverlay && (
        <>
          <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => onToggleVisibility(photo, e)}
              className={`p-1.5 rounded ${photo.is_visible ? 'bg-green-600' : 'bg-zinc-600'}`}
              title={photo.is_visible ? 'Visible in public gallery' : 'Hidden from public gallery'}
            >
              {photo.is_visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(photo);
              }}
              className="p-1.5 bg-red-600 rounded"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
          {!photo.is_visible && (
            <div className="absolute top-10 left-2">
              <EyeOff className="w-5 h-5 text-zinc-400" />
            </div>
          )}
        </>
      )}
    </motion.div>
  );
};

const GalleryManager: React.FC = () => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  
  // Filters
  const [filterResidency, setFilterResidency] = useState<string>('all');
  const [filterTag, setFilterTag] = useState<string>('');
  const [filterVisibility, setFilterVisibility] = useState<string>('all'); // 'all', 'visible', 'hidden'
  
  // Drag state for file upload
  const [isDragging, setIsDragging] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);
  
  // Active drag item for reordering
  const [activeId, setActiveId] = useState<string | null>(null);
  
  // Upload queue
  const [uploadingFiles, setUploadingFiles] = useState<UploadingFile[]>([]);
  const isUploading = uploadingFiles.some(f => f.status === 'uploading' || f.status === 'pending');
  
  const containerRef = useRef<HTMLDivElement>(null);

  // DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    fetchPhotos();
  }, [filterResidency, filterTag, filterVisibility]);

  // Keyboard navigation for modal
  useEffect(() => {
    if (!selectedPhoto) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        navigatePrev();
      } else if (e.key === 'ArrowRight') {
        navigateNext();
      } else if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, selectedIndex, photos]);

  const navigatePrev = () => {
    if (photos.length === 0) return;
    const newIndex = selectedIndex > 0 ? selectedIndex - 1 : photos.length - 1;
    setSelectedIndex(newIndex);
    setSelectedPhoto(photos[newIndex]);
  };

  const navigateNext = () => {
    if (photos.length === 0) return;
    const newIndex = selectedIndex < photos.length - 1 ? selectedIndex + 1 : 0;
    setSelectedIndex(newIndex);
    setSelectedPhoto(photos[newIndex]);
  };

  const handleSelectPhoto = (photo: GalleryPhoto) => {
    const index = photos.findIndex(p => p.id === photo.id);
    setSelectedIndex(index);
    setSelectedPhoto(photo);
  };

  // Helper to check if file/URL is a video
  const isVideoFile = (url: string) => {
    const videoExtensions = ['.mp4', '.webm', '.mov', '.avi', '.mkv', '.m4v'];
    return videoExtensions.some(ext => url.toLowerCase().includes(ext));
  };

  // Helper to check if a file is an image or video
  const isMediaFile = (file: File) => {
    return file.type.startsWith('image/') || file.type.startsWith('video/');
  };

  // Paste event listener
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      
      const mediaFiles: File[] = [];
      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/') || items[i].type.startsWith('video/')) {
          const file = items[i].getAsFile();
          if (file) mediaFiles.push(file);
        }
      }
      
      if (mediaFiles.length > 0) {
        e.preventDefault();
        handleFilesDropped(mediaFiles);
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
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (filterResidency && filterResidency !== 'all') {
        query = query.eq('residency_name', filterResidency);
      }

      if (filterTag) {
        query = query.contains('tags', [filterTag]);
      }

      if (filterVisibility === 'visible') {
        query = query.eq('is_visible', true);
      } else if (filterVisibility === 'hidden') {
        query = query.eq('is_visible', false);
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

  // Recursively get files from directory entries
  const getFilesFromEntry = async (entry: FileSystemEntry): Promise<File[]> => {
    if (entry.isFile) {
      return new Promise((resolve) => {
        (entry as FileSystemFileEntry).file((file) => {
          if (isMediaFile(file)) {
            resolve([file]);
          } else {
            resolve([]);
          }
        }, () => resolve([]));
      });
    } else if (entry.isDirectory) {
      const dirReader = (entry as FileSystemDirectoryEntry).createReader();
      return new Promise((resolve) => {
        const allFiles: File[] = [];
        const readEntries = () => {
          dirReader.readEntries(async (entries) => {
            if (entries.length === 0) {
              resolve(allFiles);
            } else {
              for (const subEntry of entries) {
                const files = await getFilesFromEntry(subEntry);
                allFiles.push(...files);
              }
              readEntries(); // Continue reading (directories can return entries in batches)
            }
          }, () => resolve(allFiles));
        };
        readEntries();
      });
    }
    return [];
  };

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    setDragCounter(0);
    
    const items = e.dataTransfer.items;
    const allFiles: File[] = [];
    
    // Check if we have directory entries (for folder drops)
    if (items && items.length > 0) {
      const entries: FileSystemEntry[] = [];
      for (let i = 0; i < items.length; i++) {
        const entry = items[i].webkitGetAsEntry?.();
        if (entry) entries.push(entry);
      }
      
      if (entries.length > 0) {
        for (const entry of entries) {
          const files = await getFilesFromEntry(entry);
          allFiles.push(...files);
        }
      }
    }
    
    // Fallback to regular files if no entries found
    if (allFiles.length === 0) {
      const files = Array.from(e.dataTransfer.files).filter(isMediaFile);
      allFiles.push(...files);
    }
    
    if (allFiles.length > 0) {
      handleFilesDropped(allFiles);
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

      console.log('Uploading file:', { name: item.file.name, type: item.file.type, size: item.file.size, filePath });

      const { error: uploadError, data: uploadData } = await supabase.storage
        .from('gallery-photos')
        .upload(filePath, item.file, {
          contentType: item.file.type,
        });

      if (uploadError) {
        console.error('Storage upload error:', uploadError);
        throw uploadError;
      }
      
      console.log('Upload successful:', uploadData);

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

  const handleToggleVisibility = async (photo: GalleryPhoto, e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      const { error } = await supabase
        .from('gallery_photos')
        .update({ is_visible: !photo.is_visible })
        .eq('id', photo.id);

      if (error) throw error;

      toast.success(photo.is_visible ? 'Hidden from public gallery' : 'Visible in public gallery');
      fetchPhotos();
    } catch (error) {
      console.error('Error toggling visibility:', error);
      toast.error('Failed to update visibility');
    }
  };


  // Handle drag start for reordering
  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  // Handle drag end for reordering
  const handleDragEnd = async (event: DragEndEvent) => {
    setActiveId(null);
    
    const { active, over } = event;
    
    if (!over || active.id === over.id) return;
    
    const oldIndex = photos.findIndex(p => p.id === active.id);
    const newIndex = photos.findIndex(p => p.id === over.id);
    
    // Optimistically update UI
    const newPhotos = arrayMove(photos, oldIndex, newIndex);
    setPhotos(newPhotos);
    
    // Update display_order in database
    try {
      const updates = newPhotos.map((photo, index) => ({
        id: photo.id,
        display_order: index,
      }));
      
      // Update each photo's display_order
      for (const update of updates) {
        await supabase
          .from('gallery_photos')
          .update({ display_order: update.display_order })
          .eq('id', update.id);
      }
      
      toast.success('Gallery order updated');
    } catch (error) {
      console.error('Error updating order:', error);
      toast.error('Failed to update order');
      fetchPhotos(); // Revert to server state
    }
  };

  const activePhoto = activeId ? photos.find(p => p.id === activeId) : null;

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
                <p className="text-2xl font-bold text-white">Drop photos, videos, or folders</p>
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

          <Select value={filterVisibility} onValueChange={setFilterVisibility}>
            <SelectTrigger className="w-40 bg-zinc-900 border-zinc-700 text-white">
              <Eye className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Visibility" />
            </SelectTrigger>
            <SelectContent className="bg-zinc-800 border-zinc-700 text-white">
              <SelectItem value="all" className="text-white focus:text-white">All Photos</SelectItem>
              <SelectItem value="visible" className="text-white focus:text-white">Visible Only</SelectItem>
              <SelectItem value="hidden" className="text-white focus:text-white">Hidden Only</SelectItem>
            </SelectContent>
          </Select>

          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {allTags.slice(0, 10).map(tag => (
                <Badge
                  key={tag}
                  variant={filterTag === tag ? 'default' : 'outline'}
                  className="cursor-pointer text-zinc-200 border-zinc-600 hover:bg-zinc-800"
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
            <p className="text-zinc-300 text-lg">Drop photos or videos here to get started</p>
            <p className="text-zinc-400 text-sm mt-2">or click to browse • paste from clipboard</p>
            <input
              id="file-input"
              type="file"
              accept="image/*,video/*"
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
          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onDragCancel={() => setActiveId(null)}
          >
            <SortableContext items={photos.map(p => p.id)} strategy={rectSortingStrategy}>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {photos.map((photo, index) => (
                  <SortablePhoto
                    key={photo.id}
                    photo={photo}
                    index={index}
                    isVideoFile={isVideoFile}
                    onSelect={handleSelectPhoto}
                    onToggleVisibility={handleToggleVisibility}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </SortableContext>
            
            {/* Drag overlay - floating preview */}
            <DragOverlay dropAnimation={{
              duration: 200,
              easing: 'cubic-bezier(0.18, 0.67, 0.6, 1.22)',
            }}>
              {activePhoto ? (
                <div className="aspect-square w-full rounded-lg overflow-hidden shadow-2xl shadow-black/80 ring-2 ring-primary scale-105 rotate-3">
                  {isVideoFile(activePhoto.image_url) ? (
                    <div className="w-full h-full bg-zinc-900 flex items-center justify-center relative">
                      <video 
                        src={activePhoto.image_url}
                        className="w-full h-full object-cover"
                        muted
                        preload="metadata"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-12 h-12 bg-black/60 rounded-full flex items-center justify-center">
                          <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <img 
                      src={activePhoto.image_url} 
                      alt={activePhoto.title || 'Gallery photo'} 
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ) : null}
            </DragOverlay>
          </DndContext>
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
              {/* Close button */}
              <button 
                className="absolute top-4 right-4 p-2 bg-zinc-800 rounded-full z-10 hover:bg-zinc-700 transition-colors"
                onClick={() => setSelectedPhoto(null)}
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation buttons */}
              {photos.length > 1 && (
                <>
                  <button
                    className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-zinc-800/80 rounded-full z-10 hover:bg-zinc-700 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigatePrev();
                    }}
                  >
                    <ChevronLeft className="w-8 h-8" />
                  </button>
                  <button
                    className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-zinc-800/80 rounded-full z-10 hover:bg-zinc-700 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateNext();
                    }}
                  >
                    <ChevronRight className="w-8 h-8" />
                  </button>
                </>
              )}

              {/* Counter */}
              <div className="absolute top-4 left-4 px-3 py-1 bg-zinc-800/80 rounded-full text-sm text-zinc-300">
                {selectedIndex + 1} / {photos.length}
              </div>

              <motion.div 
                key={selectedPhoto.id}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="max-w-4xl max-h-[90vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {isVideoFile(selectedPhoto.image_url) ? (
                  <video 
                    src={selectedPhoto.image_url}
                    controls
                    autoPlay
                    className="max-w-full max-h-[70vh] mx-auto rounded-lg"
                  />
                ) : (
                  <img 
                    src={selectedPhoto.image_url} 
                    alt={selectedPhoto.title || 'Gallery photo'}
                    className="max-w-full max-h-[70vh] object-contain mx-auto rounded-lg"
                  />
                )}
                <div className="mt-4 bg-zinc-900/80 rounded-lg p-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-zinc-500 uppercase tracking-wider">Caption</label>
                      <Input
                        value={selectedPhoto.description || ''}
                        onChange={(e) => setSelectedPhoto({ ...selectedPhoto, description: e.target.value })}
                        onBlur={async () => {
                          const { error } = await supabase
                            .from('gallery_photos')
                            .update({ description: selectedPhoto.description })
                            .eq('id', selectedPhoto.id);
                          if (!error) {
                            setPhotos(photos.map(p => p.id === selectedPhoto.id ? { ...p, description: selectedPhoto.description } : p));
                            toast.success('Caption saved');
                          }
                        }}
                        placeholder="Add a caption..."
                        className="bg-zinc-800 border-zinc-700 text-white mt-1"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-zinc-500 uppercase tracking-wider">Title</label>
                      <Input
                        value={selectedPhoto.title || ''}
                        onChange={(e) => setSelectedPhoto({ ...selectedPhoto, title: e.target.value })}
                        onBlur={async () => {
                          const { error } = await supabase
                            .from('gallery_photos')
                            .update({ title: selectedPhoto.title })
                            .eq('id', selectedPhoto.id);
                          if (!error) {
                            setPhotos(photos.map(p => p.id === selectedPhoto.id ? { ...p, title: selectedPhoto.title } : p));
                            toast.success('Title saved');
                          }
                        }}
                        placeholder="Add a title..."
                        className="bg-zinc-800 border-zinc-700 text-white mt-1"
                      />
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center mt-4">
                    {selectedPhoto.residency_name && (
                      <Badge variant="outline" className="text-zinc-200 border-zinc-500">
                        {RESIDENCIES.find(r => r.value === selectedPhoto.residency_name)?.label}
                      </Badge>
                    )}
                    {selectedPhoto.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-zinc-200 bg-zinc-700">{tag}</Badge>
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
