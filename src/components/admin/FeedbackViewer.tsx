import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Mail, Phone, Calendar, CheckCircle, Trash2 } from 'lucide-react';
import { getBilingualFeedback, BilingualFeedback, deleteBilingualFeedback } from '@/services/bilingualFirestore';
import { updateDoc, doc } from 'firebase/firestore';
import { db } from '@/lib/firebase';

interface FeedbackViewerProps {
  onUpdate: () => void;
}

export const FeedbackViewer: React.FC<FeedbackViewerProps> = ({ onUpdate }) => {
  const [feedback, setFeedback] = useState<BilingualFeedback[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [filter, setFilter] = useState<'all' | 'unread' | 'read'>('all');

  useEffect(() => {
    loadFeedback();
  }, []);

  const loadFeedback = async () => {
    try {
      const feedbackData = await getBilingualFeedback();
      setFeedback(feedbackData);
    } catch (error) {
      console.error('Error loading feedback:', error);
      setMessage({ type: 'error', text: 'Failed to load feedback' });
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (feedbackItem: BilingualFeedback) => {
    if (feedbackItem.isRead) return;

    try {
      await updateDoc(doc(db, 'feedback', feedbackItem.id!), { isRead: true });
      await loadFeedback();
      onUpdate();
      setMessage({ type: 'success', text: 'Marked as read' });
    } catch (error) {
      console.error('Error marking feedback as read:', error);
      setMessage({ type: 'error', text: 'Failed to mark as read' });
    }
  };

  const handleDeleteFeedback = async (feedbackItem: BilingualFeedback) => {
    if (!confirm(`Are you sure you want to delete feedback from ${feedbackItem.name}? This action cannot be undone.`)) {
      return;
    }

    try {
      await deleteBilingualFeedback(feedbackItem.id!);
      await loadFeedback();
      onUpdate();
      setMessage({ type: 'success', text: 'Feedback deleted successfully' });
    } catch (error) {
      console.error('Error deleting feedback:', error);
      setMessage({ type: 'error', text: 'Failed to delete feedback' });
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return 'Unknown date';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredFeedback = feedback.filter(item => {
    if (filter === 'unread') return !item.isRead;
    if (filter === 'read') return item.isRead;
    return true;
  });

  const unreadCount = feedback.filter(f => !f.isRead).length;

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
        <h2 className="text-2xl font-serif font-bold">Contact Feedback</h2>
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
          >
            All ({feedback.length})
          </Button>
          <Button
            variant={filter === 'unread' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('unread')}
          >
            Unread ({unreadCount})
          </Button>
          <Button
            variant={filter === 'read' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('read')}
          >
            Read ({feedback.length - unreadCount})
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {filteredFeedback.map((item) => (
          <Card 
            key={item.id} 
            className={`${!item.isRead ? 'border-primary/50 bg-primary/5' : ''}`}
          >
            <CardHeader>
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-lg">{item.name}</CardTitle>
                    {!item.isRead && (
                      <Badge variant="default" className="text-xs">
                        New
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="font-medium text-base">
                    {typeof item.subject === 'string' ? item.subject : item.subject.en}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  {!item.isRead && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleMarkAsRead(item)}
                    >
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Mark as Read
                    </Button>
                  )}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDeleteFeedback(item)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-muted/50 rounded-lg p-4">
                <p className="text-sm leading-relaxed">
                  {typeof item.message === 'string' ? item.message : item.message.en}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a 
                    href={`mailto:${item.email}`}
                    className="hover:text-primary transition-colors"
                  >
                    {item.email}
                  </a>
                </div>
                
                {item.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    <a 
                      href={`tel:${item.phone}`}
                      className="hover:text-primary transition-colors"
                    >
                      {item.phone}
                    </a>
                  </div>
                )}
                
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(item.createdAt)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredFeedback.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            {filter === 'all' 
              ? 'No feedback received yet.' 
              : filter === 'unread'
              ? 'No unread feedback.'
              : 'No read feedback.'
            }
          </p>
        </div>
      )}
    </div>
  );
};