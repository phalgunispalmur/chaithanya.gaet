import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Plus, Trash2, Save, Edit } from 'lucide-react';
import { getBilingualGalleryItems, addBilingualGalleryItem, updateBilingualGalleryItem, BilingualGalleryItem } from '@/services/bilingualFirestore';
import { deleteDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { uploadImage, validateFile, IMAGE_TYPES, MAX_IMAGE_SIZE } from '@/services/imageService';

interface GalleryManagerProps {
  onUpdate: () => void;
}

export const GalleryManager: React.FC<GalleryManagerProps> = ({ onUpdate }) => {
  const [galleryItems, setGalleryItems] = useState<BilingualGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [editingItem, setEditingItem] = useState<BilingualGalleryItem | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'events'
  });

  const categories = [
    { value: 'events', label: 'Events' },
    { value: 'programs', label: 'Programs' },
    { value: 'awards', label: 'Awards' },
    { value: 'community', label: 'Community' }
  ];

  useEffect(() => {
    loadGalleryItems();
  }, []);

  const loadGalleryItems = async () => {
    try {
      const items = await getBilingualGalleryItems();
      setGalleryItems(items);
    } catch (error) {
      console.error('Error loading gallery items:', error);
      setMessage({ type: 'error', text: 'Failed to load gallery items' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      category: 'events'
    });
    setImageFile(null);
    setUploadProgress(0);
    setEditingItem(null);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    resetForm();
    setMessage(null);
  };

  const handleEdit = (item: BilingualGalleryItem) => {
    setEditingItem(item);
    setFormData({
      title: typeof item.title === 'string' ? item.title : item.title.en,
      description: typeof item.description === 'string' ? item.description : item.description.en,
      category: item.category
    });
    setDialogOpen(true);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const error = validateFile(file, IMAGE_TYPES, MAX_IMAGE_SIZE);
      if (error) {
        setMessage({ type: 'error', text: error });
        return;
      }
      setImageFile(file);
      setMessage(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!editingItem && !imageFile) {
      setMessage({ type: 'error', text: 'Please select an image' });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      let imageUrl = editingItem?.imageUrl || '';

      // Upload new image if selected
      if (imageFile) {
        imageUrl = await uploadImage(
          imageFile, 
          'gallery', 
          (progress) => setUploadProgress(progress)
        );
      }

      if (editingItem) {
        // Update existing item
        await updateBilingualGalleryItem(editingItem.id!, {
          ...formData,
          imageUrl
        });
        setMessage({ type: 'success', text: 'Gallery item updated successfully!' });
      } else {
        // Add new item
        await addBilingualGalleryItem({
          ...formData,
          imageUrl
        });
        setMessage({ type: 'success', text: 'Image added to gallery successfully!' });
      }

      await loadGalleryItems();
      onUpdate();
      setTimeout(closeDialog, 1500);
    } catch (error) {
      console.error('Error saving gallery item:', error);
      setMessage({ type: 'error', text: `Failed to ${editingItem ? 'update' : 'add'} gallery item` });
    } finally {
      setSaving(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (item: BilingualGalleryItem) => {
    if (!confirm(`Are you sure you want to delete "${typeof item.title === 'string' ? item.title : item.title.en}"?`)) {
      return;
    }

    try {
      await deleteDoc(doc(db, 'gallery', item.id!));
      await loadGalleryItems();
      onUpdate();
      setMessage({ type: 'success', text: 'Image deleted successfully!' });
    } catch (error) {
      console.error('Error deleting gallery item:', error);
      setMessage({ type: 'error', text: 'Failed to delete image' });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {message && (
        <Alert variant={message.type === 'error' ? 'destructive' : 'default'}>
          <AlertDescription>{message.text}</AlertDescription>
        </Alert>
      )}

      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-serif font-bold">Gallery Management</h2>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setDialogOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Add Image
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingItem ? 'Edit Image' : 'Add New Image'}</DialogTitle>
              <DialogDescription>
                {editingItem ? 'Update the image details' : 'Upload a new image to the gallery'}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              {message && (
                <Alert variant={message.type === 'error' ? 'destructive' : 'default'}>
                  <AlertDescription>{message.text}</AlertDescription>
                </Alert>
              )}

              <div>
                <label className="text-sm font-medium mb-2 block">Title</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  rows={3}
                  required
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background"
                  required
                >
                  {categories.map(cat => (
                    <option key={cat.value} value={cat.value}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Image</label>
                <Input
                  type="file"
                  accept={IMAGE_TYPES.join(',')}
                  onChange={handleImageChange}
                  required={!editingItem}
                />
                {editingItem && !imageFile && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Leave empty to keep current image
                  </p>
                )}
                {editingItem && editingItem.imageUrl && !imageFile && (
                  <div className="mt-2">
                    <img 
                      src={editingItem.imageUrl} 
                      alt="Current" 
                      className="w-20 h-20 object-cover rounded border"
                    />
                  </div>
                )}
                {uploadProgress > 0 && (
                  <div className="mt-2">
                    <div className="bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{ width: `${uploadProgress}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Uploading: {Math.round(uploadProgress)}%
                    </p>
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={closeDialog}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving || (!editingItem && !imageFile)}>
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      {editingItem ? 'Updating...' : 'Adding...'}
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      {editingItem ? 'Update Image' : 'Add Image'}
                    </>
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {galleryItems.map((item) => (
          <Card key={item.id} className="overflow-hidden group">
            <div className="aspect-square overflow-hidden relative">
              <img 
                src={item.imageUrl} 
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEdit(item)}
                  className="bg-white/20 border-white/30 text-white hover:bg-white/30"
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => handleDelete(item)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <CardContent className="p-3">
              <h3 className="font-medium text-sm mb-1 line-clamp-1">
                {typeof item.title === 'string' ? item.title : item.title.en}
              </h3>
              <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                {typeof item.description === 'string' ? item.description : item.description.en}
              </p>
              <Badge variant="outline" className="text-xs">
                {categories.find(c => c.value === item.category)?.label || item.category}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {galleryItems.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No images in gallery. Add your first image!</p>
        </div>
      )}
    </div>
  );
};