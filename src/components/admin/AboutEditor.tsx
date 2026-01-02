import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Save, Plus, X, Edit, Trash2, Check } from 'lucide-react';
import { getWebsiteData, updateAboutData, updateImpactData, WebsiteData, getVisionVersions, addVisionVersion, updateVisionVersion, deleteVisionVersion, setActiveVisionVersion, VisionVersion } from '@/services/firestore';
import { initializeDefaultVision } from '@/utils/initializeVision';
import { migrateExistingVision } from '@/utils/migrateVision';
import { useAuth } from '@/contexts/AuthContext';
import { auth } from '@/lib/firebase';

export const AboutEditor: React.FC = () => {
  const { currentUser, isAdmin } = useAuth();
  const [data, setData] = useState<WebsiteData>({
    about: {
      vision: '',
      objectives: []
    },
    impact: {
      totalPrograms: 0,
      yearsActive: 0,
      villagesReached: '',
      livesImpacted: ''
    }
  });
  const [visionVersions, setVisionVersions] = useState<VisionVersion[]>([]);
  const [selectedVisionId, setSelectedVisionId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [newObjective, setNewObjective] = useState('');
  const [isVisionDialogOpen, setIsVisionDialogOpen] = useState(false);
  const [editingVision, setEditingVision] = useState<VisionVersion | null>(null);
  const [newVisionTitle, setNewVisionTitle] = useState('');
  const [newVisionContent, setNewVisionContent] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [websiteData, versions] = await Promise.all([
        getWebsiteData(),
        getVisionVersions()
      ]);

      if (websiteData) {
        setData(websiteData);
      }

      // Try to migrate existing vision if no versions exist
      if (versions.length === 0) {
        console.log('No vision versions found, attempting migration...');
        await migrateExistingVision();
        // Reload versions after migration
        const updatedVersions = await getVisionVersions();
        
        if (updatedVersions.length === 0) {
          // If still no versions after migration, initialize default
          console.log('No vision found to migrate, initializing default...');
          await initializeDefaultVision();
          const finalVersions = await getVisionVersions();
          setVisionVersions(finalVersions);
          const activeVersion = finalVersions.find(v => v.isActive);
          if (activeVersion) {
            setSelectedVisionId(activeVersion.id || '');
          }
        } else {
          setVisionVersions(updatedVersions);
          const activeVersion = updatedVersions.find(v => v.isActive);
          if (activeVersion) {
            setSelectedVisionId(activeVersion.id || '');
          }
        }
      } else {
        setVisionVersions(versions);
        const activeVersion = versions.find(v => v.isActive);
        if (activeVersion) {
          setSelectedVisionId(activeVersion.id || '');
        }
      }
    } catch (error) {
      console.error('Error loading data:', error);
      setMessage({ type: 'error', text: 'Failed to load data: ' + (error as Error).message });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    
    try {
      await Promise.all([
        updateAboutData(data.about),
        updateImpactData(data.impact)
      ]);
      setMessage({ type: 'success', text: 'Data saved successfully!' });
    } catch (error) {
      console.error('Error saving data:', error);
      setMessage({ type: 'error', text: 'Failed to save data' });
    } finally {
      setSaving(false);
    }
  };

  const addObjective = () => {
    if (newObjective.trim()) {
      setData(prev => ({
        ...prev,
        about: {
          ...prev.about,
          objectives: [...prev.about.objectives, newObjective.trim()]
        }
      }));
      setNewObjective('');
    }
  };

  const removeObjective = (index: number) => {
    setData(prev => ({
      ...prev,
      about: {
        ...prev.about,
        objectives: prev.about.objectives.filter((_, i) => i !== index)
      }
    }));
  };

  const handleVisionVersionChange = async (versionId: string) => {
    try {
      setSelectedVisionId(versionId);
      await setActiveVisionVersion(versionId);
      await loadData(); // Reload to ensure UI reflects the change
      setMessage({ type: 'success', text: 'Active vision version updated!' });
    } catch (error) {
      console.error('Error updating active vision version:', error);
      setMessage({ type: 'error', text: 'Failed to update active vision version' });
    }
  };

  const openVisionDialog = (version?: VisionVersion) => {
    // Clear any existing messages when opening dialog
    setMessage(null);
    
    if (version) {
      setEditingVision(version);
      setNewVisionTitle(version.title);
      setNewVisionContent(version.content);
    } else {
      setEditingVision(null);
      setNewVisionTitle('');
      setNewVisionContent('');
    }
    setIsVisionDialogOpen(true);
  };

  const saveVisionVersion = async () => {
    if (!newVisionTitle.trim() || !newVisionContent.trim()) {
      setMessage({ type: 'error', text: 'Title and content are required' });
      return;
    }

    // Check authentication and admin status
    if (!currentUser) {
      setMessage({ type: 'error', text: 'You must be logged in to perform this action' });
      return;
    }

    if (!isAdmin) {
      setMessage({ type: 'error', text: 'You must be an admin to perform this action' });
      return;
    }

    setSaving(true);
    setMessage(null);

    try {
      console.log('Saving vision version...', {
        user: currentUser.uid,
        isAdmin,
        editing: !!editingVision,
        title: newVisionTitle.trim(),
        contentLength: newVisionContent.trim().length
      });

      if (editingVision) {
        await updateVisionVersion(editingVision.id!, {
          title: newVisionTitle.trim(),
          content: newVisionContent.trim()
        });
        setMessage({ type: 'success', text: 'Vision version updated!' });
      } else {
        const newId = await addVisionVersion({
          title: newVisionTitle.trim(),
          content: newVisionContent.trim(),
          isActive: visionVersions.length === 0 // Make first version active
        });
        
        // If this is the first version, set it as selected
        if (visionVersions.length === 0) {
          setSelectedVisionId(newId);
        }
        setMessage({ type: 'success', text: 'Vision version created!' });
      }
      
      // Reload data to get updated versions
      await loadData();
      
      // Close dialog and reset form
      setIsVisionDialogOpen(false);
      setNewVisionTitle('');
      setNewVisionContent('');
      setEditingVision(null);
    } catch (error) {
      console.error('Error saving vision version:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setMessage({ 
        type: 'error', 
        text: `Failed to save vision version: ${errorMessage}. Please check your permissions and try again.` 
      });
    } finally {
      setSaving(false);
    }
  };

  const deleteVisionVersionHandler = async (id: string) => {
    if (visionVersions.length <= 1) {
      setMessage({ type: 'error', text: 'Cannot delete the last vision version' });
      return;
    }

    if (!confirm('Are you sure you want to delete this vision version? This action cannot be undone.')) {
      return;
    }

    try {
      await deleteVisionVersion(id);
      
      // If deleting active version, set another one as active
      if (selectedVisionId === id) {
        const remainingVersions = visionVersions.filter(v => v.id !== id);
        if (remainingVersions.length > 0) {
          await setActiveVisionVersion(remainingVersions[0].id!);
          setSelectedVisionId(remainingVersions[0].id!);
        }
      }
      
      setMessage({ type: 'success', text: 'Vision version deleted!' });
      await loadData(); // Reload data
    } catch (error) {
      console.error('Error deleting vision version:', error);
      setMessage({ type: 'error', text: 'Failed to delete vision version' });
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* About Section */}
        <Card>
          <CardHeader>
            <CardTitle>About & Vision</CardTitle>
            <CardDescription>
              Edit the organization's vision and objectives
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium">Vision Versions</label>
                <Dialog open={isVisionDialogOpen} onOpenChange={setIsVisionDialogOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" onClick={() => openVisionDialog()}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Version
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{editingVision ? 'Edit Vision Version' : 'Add Vision Version'}</DialogTitle>
                      <DialogDescription>
                        {editingVision ? 'Update the vision version details.' : 'Create a new vision version.'}
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">Title</label>
                        <Input
                          value={newVisionTitle}
                          onChange={(e) => setNewVisionTitle(e.target.value)}
                          placeholder="e.g., Vision 2024, Updated Vision, etc."
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">Content</label>
                        <Textarea
                          value={newVisionContent}
                          onChange={(e) => setNewVisionContent(e.target.value)}
                          placeholder="Enter vision statement..."
                          rows={6}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsVisionDialogOpen(false)} disabled={saving}>
                        Cancel
                      </Button>
                      <Button onClick={saveVisionVersion} disabled={saving}>
                        {saving ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            {editingVision ? 'Updating...' : 'Creating...'}
                          </>
                        ) : (
                          editingVision ? 'Update' : 'Create'
                        )}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="space-y-2">
                <Select value={selectedVisionId} onValueChange={handleVisionVersionChange} disabled={visionVersions.length === 0}>
                  <SelectTrigger>
                    <SelectValue placeholder={visionVersions.length === 0 ? "No vision versions available" : "Select active vision version"} />
                  </SelectTrigger>
                  <SelectContent>
                    {visionVersions.map((version) => (
                      <SelectItem key={version.id} value={version.id || ''}>
                        {version.title} {version.isActive && '(Active)'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="space-y-2">
                  {visionVersions.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <p className="mb-4">No vision versions found.</p>
                      <Button variant="outline" onClick={() => openVisionDialog()}>
                        <Plus className="w-4 h-4 mr-2" />
                        Create First Vision
                      </Button>
                    </div>
                  ) : (
                    visionVersions.map((version) => (
                      <div key={version.id} className={`flex items-start justify-between p-4 rounded-lg border ${version.isActive ? 'bg-primary/5 border-primary/20' : 'bg-muted/30 border-muted'}`}>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="font-medium text-sm">{version.title}</div>
                            {version.isActive && (
                              <div className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs">
                                <Check className="w-3 h-3" />
                                Active
                              </div>
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground mb-2">
                            Created: {version.createdAt?.toDate?.()?.toLocaleDateString() || 'Unknown'}
                          </div>
                          <div className="text-sm text-foreground/80 line-clamp-3">
                            {version.content}
                          </div>
                        </div>
                        <div className="flex gap-1 ml-3">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => openVisionDialog(version)}
                            title="Edit vision"
                          >
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => deleteVisionVersionHandler(version.id!)}
                            disabled={visionVersions.length <= 1}
                            title={visionVersions.length <= 1 ? "Cannot delete the last vision" : "Delete vision"}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Objectives</label>
              <div className="space-y-4">
                {/* <div className="p-4 border rounded-lg bg-muted/30">
                  <p className="text-sm text-muted-foreground mb-4">
                    Add objectives in structured format with categories. Use this format:
                  </p>
                  <div className="text-xs text-muted-foreground bg-background p-3 rounded border font-mono">
                    <div>**Category Name**</div>
                    <div>* First objective point</div>
                    <div>* Second objective point</div>
                    <div>&nbsp;</div>
                    <div>**Another Category**</div>
                    <div>* Another objective point</div>
                  </div>
                </div> */}
                
                <Textarea
                  value={data.about.objectives.join('\n')}
                  onChange={(e) => {
                    const objectivesArray = e.target.value.split('\n').filter(line => line.trim());
                    setData(prev => ({
                      ...prev,
                      about: { ...prev.about, objectives: objectivesArray }
                    }));
                  }}
                  placeholder="Enter objectives with categories..."
                  rows={12}
                  className="font-mono text-sm"
                />
                
                <div className="text-xs text-muted-foreground">
                  Use ** for category headings and * for bullet points. Each line will be treated as a separate item.
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Impact Statistics */}
        <Card>
          <CardHeader>
            <CardTitle>Impact Statistics</CardTitle>
            <CardDescription>
              Update the key impact numbers displayed on the website
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Total Programs</label>
              <Input
                type="number"
                value={data.impact.totalPrograms}
                onChange={(e) => setData(prev => ({
                  ...prev,
                  impact: { ...prev.impact, totalPrograms: parseInt(e.target.value) || 0 }
                }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Years Active</label>
              <Input
                type="number"
                value={data.impact.yearsActive}
                onChange={(e) => setData(prev => ({
                  ...prev,
                  impact: { ...prev.impact, yearsActive: parseInt(e.target.value) || 0 }
                }))}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Villages Reached</label>
              <Input
                value={data.impact.villagesReached}
                onChange={(e) => setData(prev => ({
                  ...prev,
                  impact: { ...prev.impact, villagesReached: e.target.value }
                }))}
                placeholder="e.g., Multiple, 25+, etc."
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Lives Impacted</label>
              <Input
                value={data.impact.livesImpacted}
                onChange={(e) => setData(prev => ({
                  ...prev,
                  impact: { ...prev.impact, livesImpacted: e.target.value }
                }))}
                placeholder="e.g., 100s, 1000+, etc."
              />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={saving}>
          {saving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Saving...
            </>
          ) : (
            <>
              <Save className="w-4 h-4 mr-2" />
              Save Changes
            </>
          )}
        </Button>
      </div>
    </div>
  );
};