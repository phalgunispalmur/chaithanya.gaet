import React from 'react';
import { X, Calendar, User } from 'lucide-react';
import { NewsArticle } from '@/services/newsService';

interface ArticleDetailModalProps {
  article: NewsArticle;
  isOpen: boolean;
  onClose: () => void;
}

export const ArticleDetailModal: React.FC<ArticleDetailModalProps> = ({
  article,
  isOpen,
  onClose
}) => {
  // Use article data directly
  const displayArticle = article;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <span className="bg-primary/10 text-primary px-3 py-1 rounded text-sm font-medium">
              {article.category}
            </span>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {article.publishedAt.toDate().toLocaleDateString()}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">

          {/* Featured Image */}
          {displayArticle.imageUrl && (
            <div className="aspect-video w-full overflow-hidden">
              <img
                src={displayArticle.imageUrl}
                alt={displayArticle.title.en}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6">
            {/* Title */}
            <h1 className="text-3xl font-serif font-bold mb-4">
              {displayArticle.title.en}
            </h1>

            {/* Author and Date */}
            <div className="flex items-center gap-4 mb-6 text-muted-foreground">
              <span className="flex items-center gap-1">
                <User className="w-4 h-4" />
                By {displayArticle.author}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {displayArticle.publishedAt.toDate().toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>

            {/* Excerpt */}
            <div className="bg-muted/50 rounded-lg p-4 mb-6">
              <p className="text-lg italic text-muted-foreground">
                {displayArticle.excerpt.en}
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                {displayArticle.content.en}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};