import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Plus, Edit, Trash2, Save, X, Database } from 'lucide-react';
import { getPrograms, addProgram, updateProgram, deleteProgram, Program } from '@/services/firestore';
import { uploadImage, validateFile, IMAGE_TYPES, MAX_IMAGE_SIZE } from '@/services/imageService';
import { populateInitialPrograms } from '@/utils/populatePrograms';

interface ProgramsManagerProps {
  onUpdate: () => void;
}

export const ProgramsManager: React.FC<ProgramsManagerProps> = ({ onUpdate }) => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState<Program | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isPopulating, setIsPopulating] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    year: '',
    location: '',
    imageUrl: ''
  });

  useEffect(() => {
    loadPrograms();
  }, []);

  const loadPrograms = async () => {
    try {
      const programsData = await getPrograms();
      setPrograms(programsData);
    } catch (error) {
      console.error('Error loading programs:', error);
      setMessage({ type: 'error', text: 'Failed to load programs' });
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      category: '',
      description: '',
      year: '',
      location: '',
      imageUrl: ''
    });
    setEditingProgram(null);
    setImageFile(null);
    setUploadProgress(0);
  };

  const openDialog = (program?: Program) => {
    if (program) {
      setEditingProgram(program);
      setFormData({
        title: program.title,
        category: program.category,
        description: program.description,
        year: program.year,
        location: program.location,
        imageUrl: program.imageUrl || ''
      });
    } else {
      resetForm();
    }
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    resetForm();
    setMessage(null);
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
    setSaving(true);
    setMessage(null);

    try {
      let imageUrl = formData.imageUrl;

      // Upload new image if selected
      if (imageFile) {
        imageUrl = await uploadImage(
          imageFile, 
          'programs', 
          (progress) => setUploadProgress(progress)
        );
      }

      const programData = {
        ...formData,
        imageUrl
      };

      if (editingProgram) {
        await updateProgram(editingProgram.id!, programData);
        setMessage({ type: 'success', text: 'Program updated successfully!' });
      } else {
        await addProgram(programData);
        setMessage({ type: 'success', text: 'Program added successfully!' });
      }

      await loadPrograms();
      onUpdate();
      setTimeout(closeDialog, 1500);
    } catch (error) {
      console.error('Error saving program:', error);
      setMessage({ type: 'error', text: 'Failed to save program' });
    } finally {
      setSaving(false);
      setUploadProgress(0);
    }
  };

  const handleDelete = async (program: Program) => {
    if (!confirm(`Are you sure you want to delete "${program.title}"?`)) {
      return;
    }

    try {
      await deleteProgram(program.id!);
      await loadPrograms();
      onUpdate();
      setMessage({ type: 'success', text: 'Program deleted successfully!' });
    } catch (error) {
      console.error('Error deleting program:', error);
      setMessage({ type: 'error', text: 'Failed to delete program' });
    }
  };

  const handlePopulatePrograms = async () => {
    if (!confirm('This will add all the initial programs to the database. Continue?')) {
      return;
    }

    setIsPopulating(true);
    setMessage(null);

    try {
      const result = await populateInitialPrograms();
      await loadPrograms();
      onUpdate();
      setMessage({ 
        type: 'success', 
        text: `Successfully added ${result.success} programs! ${result.errors > 0 ? `(${result.errors} failed)` : ''}` 
      });
    } catch (error) {
      console.error('Error populating programs:', error);
      setMessage({ type: 'error', text: 'Failed to populate programs' });
    } finally {
      setIsPopulating(false);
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
        <h2 className="text-2xl font-serif font-bold">Programs Management</h2>
        <div className="flex gap-2">
          {programs.length === 0 && (
            <Button 
              variant="outline" 
              onClick={handlePopulatePrograms}
              disabled={isPopulating}
            >
              {isPopulating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary mr-2"></div>
                  Adding Programs...
                </>
              ) : (
                <>
                  <Database className="w-4 h-4 mr-2" />
                  Add Initial Programs
                </>
              )}
            </Button>
          )}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button onClick={() => openDialog()}>
                <Plus className="w-4 h-4 mr-2" />
                Add Program
              </Button>
            </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProgram ? 'Edit Program' : 'Add New Program'}
              </DialogTitle>
              <DialogDescription>
                {editingProgram ? 'Update program information' : 'Create a new program entry'}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4">
              {message && (
                <Alert variant={message.type === 'error' ? 'destructive' : 'default'}>
                  <AlertDescription>{message.text}</AlertDescription>
                </Alert>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Title</label>
                  <Input
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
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
                    <option value="">Select Category</option>
                    <option value="education">Education</option>
                    <option value="health">Health</option>
                    <option value="women">Women Empowerment</option>
                    <option value="child">Child Protection</option>
                    <option value="social">Social Responsibility</option>
                  </select>
                </div>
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Year</label>
                  <Input
                    value={formData.year}
                    onChange={(e) => setFormData(prev => ({ ...prev, year: e.target.value }))}
                    placeholder="e.g., 2024, Ongoing"
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Location</label>
                  <Input
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Program Image</label>
                <Input
                  type="file"
                  accept={IMAGE_TYPES.join(',')}
                  onChange={handleImageChange}
                />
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
                {formData.imageUrl && (
                  <div className="mt-2">
                    <img 
                      src={formData.imageUrl} 
                      alt="Program preview" 
                      className="w-32 h-24 object-cover rounded border"
                    />
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={closeDialog}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      {editingProgram ? 'Updating...' : 'Adding...'}
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      {editingProgram ? 'Update' : 'Add'} Program
                    </>
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((program) => (
          <Card key={program.id} className="overflow-hidden">
            {program.imageUrl && (
              <div className="aspect-video overflow-hidden">
                <img 
                  src={program.imageUrl} 
                  alt={program.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">
                  {program.title}
                </CardTitle>
                <div className="flex gap-1">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openDialog(program)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(program)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge variant="secondary">{program.category}</Badge>
                <Badge variant="outline">{program.year}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                {program.description}
              </p>
              <p className="text-xs text-muted-foreground">
                📍 {program.location}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {programs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No programs found. Add your first program!</p>
        </div>
      )}
    </div>
  );
};