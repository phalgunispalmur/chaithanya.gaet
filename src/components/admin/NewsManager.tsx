import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/hooks/use-toast';
import { 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  X, 
  Calendar,
  Eye,
  EyeOff,
  Star,
  StarOff,
  Upload
} from 'lucide-react';
import { 
  NewsArticle, 
  getNewsArticles, 
  addNewsArticle, 
  updateNewsArticle, 
  deleteNewsArticle,
  NEWS_CATEGORIES 
} from '@/services/newsService';
import { BilingualText } from '@/services/bilingualFirestore';
import { uploadImage, validateFile, IMAGE_TYPES, MAX_IMAGE_SIZE } from '@/services/imageService';
import { Timestamp } from 'firebase/firestore';

interface NewsManagerProps {
  onUpdate: () => void;
}

export const NewsManager: React.FC<NewsManagerProps> = ({ onUpdate }) => {
  const { toast } = useToast();
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Form state
  const [formData, setFormData] = useState({
    title: { en: '', kn: '' } as BilingualText,
    content: { en: '', kn: '' } as BilingualText,
    excerpt: { en: '', kn: '' } as BilingualText,
    category: '',
    author: '',
    imageUrl: '',
    featured: false,
    published: false
  });

  useEffect(() => {
    loadArticles();
  }, []);

  const loadArticles = async () => {
    try {
      const data = await getNewsArticles();
      setArticles(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load news articles",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: { en: '', kn: '' },
      content: { en: '', kn: '' },
      excerpt: { en: '', kn: '' },
      category: '',
      author: '',
      imageUrl: '',
      featured: false,
      published: false
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (article: NewsArticle) => {
    setFormData({
      title: article.title,
      content: article.content,
      excerpt: article.excerpt,
      category: article.category,
      author: article.author,
      imageUrl: article.imageUrl || '',
      featured: article.featured,
      published: article.published
    });
    setEditingId(article.id!);
    setShowForm(true);
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const validationError = validateFile(file, IMAGE_TYPES, MAX_IMAGE_SIZE);
    if (validationError) {
      toast({
        title: "Invalid File",
        description: validationError,
        variant: "destructive"
      });
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      const imageUrl = await uploadImage(file, 'news', (progress) => {
        setUploadProgress(progress);
      });
      
      setFormData(prev => ({ ...prev, imageUrl }));
      toast({
        title: "Success",
        description: "Image uploaded successfully"
      });
    } catch (error) {
      toast({
        title: "Upload Failed",
        description: error instanceof Error ? error.message : "Failed to upload image",
        variant: "destructive"
      });
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title.en || !formData.content.en || !formData.category || !formData.author) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    try {
      const articleData = {
        ...formData,
        publishedAt: formData.published ? Timestamp.now() : Timestamp.fromDate(new Date(0))
      };

      if (editingId) {
        await updateNewsArticle(editingId, articleData);
        toast({
          title: "Success",
          description: "Article updated successfully"
        });
      } else {
        await addNewsArticle(articleData);
        toast({
          title: "Success", 
          description: "Article created successfully"
        });
      }

      resetForm();
      loadArticles();
      onUpdate();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save article",
        variant: "destructive"
      });
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this article?')) return;

    try {
      await deleteNewsArticle(id);
      toast({
        title: "Success",
        description: "Article deleted successfully"
      });
      loadArticles();
      onUpdate();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete article",
        variant: "destructive"
      });
    }
  };

  const togglePublished = async (article: NewsArticle) => {
    try {
      await updateNewsArticle(article.id!, { 
        published: !article.published,
        publishedAt: !article.published ? Timestamp.now() : Timestamp.fromDate(new Date(0))
      });
      loadArticles();
      onUpdate();
      toast({
        title: "Success",
        description: `Article ${!article.published ? 'published' : 'unpublished'} successfully`
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update article status",
        variant: "destructive"
      });
    }
  };

  const toggleFeatured = async (article: NewsArticle) => {
    try {
      await updateNewsArticle(article.id!, { featured: !article.featured });
      loadArticles();
      onUpdate();
      toast({
        title: "Success",
        description: `Article ${!article.featured ? 'featured' : 'unfeatured'} successfully`
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update article status",
        variant: "destructive"
      });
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
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-serif font-semibold">News Management</h2>
          <p className="text-muted-foreground">Manage news articles and announcements</p>
        </div>
        <Button onClick={() => setShowForm(true)} disabled={showForm}>
          <Plus className="w-4 h-4 mr-2" />
          Add Article
        </Button>
      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? 'Edit Article' : 'Add New Article'}</CardTitle>
            <CardDescription>
              Fill in the article details. English content is required.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Title */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="title-en">Title (English) *</Label>
                  <Input
                    id="title-en"
                    value={formData.title.en}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      title: { ...prev.title, en: e.target.value }
                    }))}
                    placeholder="Enter article title in English"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="title-kn">Title (Kannada)</Label>
                  <Input
                    id="title-kn"
                    value={formData.title.kn || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      title: { ...prev.title, kn: e.target.value }
                    }))}
                    placeholder="Enter article title in Kannada"
                  />
                </div>
              </div>

              {/* Excerpt */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="excerpt-en">Excerpt (English) *</Label>
                  <Textarea
                    id="excerpt-en"
                    value={formData.excerpt.en}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      excerpt: { ...prev.excerpt, en: e.target.value }
                    }))}
                    placeholder="Brief summary of the article"
                    rows={3}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="excerpt-kn">Excerpt (Kannada)</Label>
                  <Textarea
                    id="excerpt-kn"
                    value={formData.excerpt.kn || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      excerpt: { ...prev.excerpt, kn: e.target.value }
                    }))}
                    placeholder="Brief summary in Kannada"
                    rows={3}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="content-en">Content (English) *</Label>
                  <Textarea
                    id="content-en"
                    value={formData.content.en}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      content: { ...prev.content, en: e.target.value }
                    }))}
                    placeholder="Full article content"
                    rows={8}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content-kn">Content (Kannada)</Label>
                  <Textarea
                    id="content-kn"
                    value={formData.content.kn || ''}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      content: { ...prev.content, kn: e.target.value }
                    }))}
                    placeholder="Full article content in Kannada"
                    rows={8}
                  />
                </div>
              </div>

              {/* Category and Author */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {NEWS_CATEGORIES.map(category => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="author">Author *</Label>
                  <Input
                    id="author"
                    value={formData.author}
                    onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
                    placeholder="Article author"
                    required
                  />
                </div>
              </div>

              {/* Image Upload */}
              <div className="space-y-2">
                <Label htmlFor="image">Featured Image</Label>
                <div className="flex items-center gap-4">
                  <Input
                    id="image"
                    type="file"
                    accept={IMAGE_TYPES.join(',')}
                    onChange={handleImageUpload}
                    disabled={uploading}
                    className="flex-1"
                  />
                  {uploading && (
                    <div className="flex items-center gap-2">
                      <div className="w-32 bg-muted rounded-full h-2">
                        <div 
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                      <span className="text-sm text-muted-foreground">{uploadProgress}%</span>
                    </div>
                  )}
                </div>
                {formData.imageUrl && (
                  <div className="mt-2">
                    <img 
                      src={formData.imageUrl} 
                      alt="Preview" 
                      className="w-32 h-20 object-cover rounded border"
                    />
                  </div>
                )}
              </div>

              {/* Switches */}
              <div className="flex items-center gap-6">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="featured"
                    checked={formData.featured}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, featured: checked }))}
                  />
                  <Label htmlFor="featured">Featured Article</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="published"
                    checked={formData.published}
                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, published: checked }))}
                  />
                  <Label htmlFor="published">Publish Immediately</Label>
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center gap-2">
                <Button type="submit" disabled={uploading}>
                  <Save className="w-4 h-4 mr-2" />
                  {editingId ? 'Update Article' : 'Create Article'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm}>
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Articles List */}
      <div className="space-y-4">
        {articles.length === 0 ? (
          <Card>
            <CardContent className="py-8 text-center">
              <p className="text-muted-foreground">No news articles found. Create your first article!</p>
            </CardContent>
          </Card>
        ) : (
          articles.map((article) => (
            <Card key={article.id}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-semibold">{article.title.en}</h3>
                      {article.featured && (
                        <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      )}
                      {article.published ? (
                        <Eye className="w-4 h-4 text-green-600" />
                      ) : (
                        <EyeOff className="w-4 h-4 text-muted-foreground" />
                      )}
                    </div>
                    <p className="text-muted-foreground mb-2">{article.excerpt.en}</p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="bg-muted px-2 py-1 rounded">{article.category}</span>
                      <span>By {article.author}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {article.publishedAt.toDate().toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  {article.imageUrl && (
                    <img 
                      src={article.imageUrl} 
                      alt={article.title.en}
                      className="w-24 h-16 object-cover rounded ml-4"
                    />
                  )}
                </div>
                <div className="flex items-center gap-2 mt-4">
                  <Button size="sm" variant="outline" onClick={() => handleEdit(article)}>
                    <Edit className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => togglePublished(article)}
                  >
                    {article.published ? (
                      <>
                        <EyeOff className="w-3 h-3 mr-1" />
                        Unpublish
                      </>
                    ) : (
                      <>
                        <Eye className="w-3 h-3 mr-1" />
                        Publish
                      </>
                    )}
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    onClick={() => toggleFeatured(article)}
                  >
                    {article.featured ? (
                      <>
                        <StarOff className="w-3 h-3 mr-1" />
                        Unfeature
                      </>
                    ) : (
                      <>
                        <Star className="w-3 h-3 mr-1" />
                        Feature
                      </>
                    )}
                  </Button>
                  <Button 
                    size="sm" 
                    variant="destructive" 
                    onClick={() => handleDelete(article.id!)}
                  >
                    <Trash2 className="w-3 h-3 mr-1" />
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
};