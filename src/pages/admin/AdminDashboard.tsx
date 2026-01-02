import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LogOut, 
  FileText, 
  Users, 
  Image, 
  MessageSquare,
  Newspaper
} from 'lucide-react';
import { getPrograms, getGalleryItems, getFeedback } from '@/services/firestore';
import { getNewsArticles } from '@/services/newsService';
import { AboutEditor } from '@/components/admin/AboutEditor';
import { ProgramsManager } from '@/components/admin/ProgramsManager';
import { GalleryManager } from '@/components/admin/GalleryManager';
import { NewsManager } from '@/components/admin/NewsManager';
import { FeedbackViewer } from '@/components/admin/FeedbackViewer';
import cgaetLogo from '@/assets/cgaet-logo.jpeg';

export const AdminDashboard: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const [stats, setStats] = useState({
    totalPrograms: 0,
    totalGalleryItems: 0,
    totalNewsArticles: 0,
    unreadFeedback: 0
  });
  const [loading, setLoading] = useState(true);

  // Load dashboard statistics
  useEffect(() => {
    const loadStats = async () => {
      try {
        const [programs, galleryItems, newsArticles, feedback] = await Promise.all([
          getPrograms(),
          getGalleryItems(),
          getNewsArticles(),
          getFeedback()
        ]);

        setStats({
          totalPrograms: programs.length,
          totalGalleryItems: galleryItems.length,
          totalNewsArticles: newsArticles.length,
          unreadFeedback: feedback.filter(f => !f.isRead).length
        });
      } catch (error) {
        console.error('Error loading dashboard stats:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      window.location.href = '/admin';
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
                <img 
                  src={cgaetLogo} 
                  alt="Chaithanya Logo" 
                  className="w-8 h-8 object-contain"
                />
              </div>
              <div>
                <h1 className="text-xl font-serif font-semibold">Chaithanya Admin</h1>
                <p className="text-sm text-muted-foreground">
                  Welcome, {currentUser?.email}
                </p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Dashboard Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Programs</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalPrograms}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Gallery Items</CardTitle>
              <Image className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalGalleryItems}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">News Articles</CardTitle>
              <Newspaper className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalNewsArticles}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Unread Feedback</CardTitle>
              <MessageSquare className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{stats.unreadFeedback}</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="about" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="about" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              About & Vision
            </TabsTrigger>
            <TabsTrigger value="programs" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Programs
            </TabsTrigger>
            <TabsTrigger value="gallery" className="flex items-center gap-2">
              <Image className="w-4 h-4" />
              Gallery
            </TabsTrigger>
            <TabsTrigger value="news" className="flex items-center gap-2">
              <Newspaper className="w-4 h-4" />
              News
            </TabsTrigger>
            <TabsTrigger value="feedback" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Feedback
              {stats.unreadFeedback > 0 && (
                <span className="ml-1 bg-primary text-primary-foreground text-xs rounded-full px-2 py-0.5">
                  {stats.unreadFeedback}
                </span>
              )}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="about">
            <AboutEditor />
          </TabsContent>

          <TabsContent value="programs">
            <ProgramsManager onUpdate={() => {
              // Refresh stats when programs are updated
              getPrograms().then(programs => {
                setStats(prev => ({ ...prev, totalPrograms: programs.length }));
              });
            }} />
          </TabsContent>

          <TabsContent value="gallery">
            <GalleryManager onUpdate={() => {
              // Refresh stats when gallery is updated
              getGalleryItems().then(items => {
                setStats(prev => ({ ...prev, totalGalleryItems: items.length }));
              });
            }} />
          </TabsContent>

          <TabsContent value="news">
            <NewsManager onUpdate={() => {
              // Refresh stats when news is updated
              getNewsArticles().then(articles => {
                setStats(prev => ({ ...prev, totalNewsArticles: articles.length }));
              });
            }} />
          </TabsContent>

          <TabsContent value="feedback">
            <FeedbackViewer onUpdate={() => {
              // Refresh stats when feedback is updated
              getFeedback().then(feedback => {
                setStats(prev => ({ 
                  ...prev, 
                  unreadFeedback: feedback.filter(f => !f.isRead).length 
                }));
              });
            }} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};