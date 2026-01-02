import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Plus, Upload, Loader2, Languages } from 'lucide-react';
import { 
  addBilingualGalleryItem, 
  getBilingualGalleryItems, 
  BilingualGalleryItem 
} from '@/services/bilingualFirestore';
import { BilingualContent } from '@/components/BilingualContent';

export const BilingualGalleryManager: React.FC = () => {
  const { toast } = useToast();
  const [galleryItems, setGalleryItems] = useState<BilingualGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'events',
    imageUrl: ''
  });

  // Load gallery items
  useEffect(() => {
    loadGalleryItems();
  }, []);

  const loadGalleryItems = async () => {
    try {
      const items = await getBilingualGalleryItems();
      setGalleryItems(items);
    } catch (error) {
      console.error('Error loading gallery items:', error);
      toast({
        title: "Error",
        description: "Failed to load gallery items",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      await addBilingualGalleryItem({
        title: formData.title,
        description: formData.description,
        category: formData.category,
        imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400'
      });

      toast({
        title: "Success",
        description: "Gallery item added with automatic Kannada translation!",
      });

      // Reset form and reload
      setFormData({ title: '', description: '', category: 'events', imageUrl: '' });
      await loadGalleryItems();
    } catch (error) {
      console.error('Error adding gallery item:', error);
      toast({
        title: "Error",
        description: "Failed to add gallery item",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-8 h-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold">Bilingual Gallery Manager</h2>
          <p className="text-muted-foreground flex items-center gap-2">
            <Languages className="w-4 h-4" />
            Automatic Kannada translation for all content
          </p>
        </div>
      </div>

      {/* Add New Item Form */}
      <Card>
        <CardHeader>
          <CardTitle>Add New Gallery Item</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Title (English) *
              </label>
              <Input
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="Enter title in English (will be auto-translated to Kannada)"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Description (English) *
              </label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Enter description in English (will be auto-translated to Kannada)"
                rows={3}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                className="w-full p-2 border border-input rounded-md bg-background"
              >
                <option value="events">Events</option>
                <option value="programs">Programs</option>
                <option value="awards">Awards</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Image URL (Optional)
              </label>
              <Input
                value={formData.imageUrl}
                onChange={(e) => setFormData(prev => ({ ...prev, imageUrl: e.target.value }))}
                placeholder="Leave empty for placeholder image"
              />
            </div>

            <Button type="submit" disabled={saving} className="w-full">
              {saving ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Adding & Translating...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Gallery Item (Auto-translate to Kannada)
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Gallery Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryItems.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <img
              src={item.imageUrl}
              alt="Gallery item"
              className="w-full h-48 object-cover"
            />
            <CardContent className="p-4">
              <h3 className="font-semibold mb-2">
                <BilingualContent content={item.title} />
              </h3>
              <p className="text-sm text-muted-foreground mb-2">
                <BilingualContent content={item.description} />
              </p>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="capitalize">{item.category}</span>
                <span className="flex items-center gap-1">
                  <Languages className="w-3 h-3" />
                  Auto-translated
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {galleryItems.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Languages className="w-12 h-12 text-muted-foreground mb-4" />
            <p className="text-muted-foreground mb-4">No gallery items yet</p>
            <p className="text-sm text-muted-foreground text-center">
              Add your first item above. It will be automatically translated to Kannada!
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};