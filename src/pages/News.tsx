import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Calendar, ArrowRight } from "lucide-react";
import { getPublishedNewsArticles, NewsArticle } from "@/services/newsService";
import { ArticleDetailModal } from "@/components/news/ArticleDetailModal";
import { cn } from "@/lib/utils";

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        const data = await getPublishedNewsArticles();
        setArticles(data);
      } catch (error) {
        console.error('Error loading news articles:', error);
      } finally {
        setLoading(false);
      }
    };

    loadArticles();
  }, []);

  // Use articles directly
  const displayArticles = articles;

  const filteredArticles = selectedCategory === "All" 
    ? displayArticles 
    : displayArticles.filter(article => article.category === selectedCategory);

  const featuredArticles = filteredArticles.filter(a => a.featured);
  const regularArticles = filteredArticles.filter(a => !a.featured);

  const openArticle = (article: NewsArticle) => {
    setSelectedArticle(article);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedArticle(null);
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative section-padding bg-gradient-news pt-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-24 left-20 w-60 h-60 bg-gradient-radial-accent rounded-full blur-3xl opacity-65"></div>
        <div className="absolute bottom-12 right-16 w-84 h-84 bg-gradient-radial-secondary rounded-full blur-3xl opacity-70"></div>
        <div className="absolute top-1/3 left-1/2 w-44 h-44 bg-gradient-radial-gray rounded-full blur-2xl opacity-60"></div>
        
        {/* Additional geometric shapes */}
        <div className="absolute top-36 right-1/3 w-16 h-16 border border-primary/30 rounded-lg rotate-45"></div>
        <div className="absolute bottom-28 left-1/3 w-10 h-10 bg-accent/20 rounded-full"></div>
        
        <div className="container-narrow mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Latest from Chaithanya
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              News & Updates
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Stay updated with our latest news, program updates, and community impact stories.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      <section className="section-padding pt-8 pb-0">
        <div className="container-narrow mx-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : featuredArticles.length > 0 ? (
            <>
              <h2 className="text-2xl font-serif font-semibold mb-8">Featured Articles</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                {featuredArticles.map((article) => (
                  <article 
                    key={article.id} 
                    className="group cursor-pointer"
                    onClick={() => openArticle(article)}
                  >
                    <div className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300">
                      {article.imageUrl && (
                        <div className="aspect-video overflow-hidden">
                          <img
                            src={article.imageUrl}
                            alt={article.title.en}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <span className="bg-primary/10 text-primary px-2 py-1 rounded text-sm font-medium">
                            {article.category}
                          </span>
                          <span className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {article.publishedAt.toDate().toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="text-xl font-serif font-semibold mb-3 group-hover:text-primary transition-colors">
                          {article.title.en}
                        </h3>
                        <p className="text-muted-foreground mb-4 line-clamp-3">
                          {article.excerpt.en}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">By {article.author}</span>
                          <ArrowRight className="w-4 h-4 text-primary group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </section>

      {/* Category Filter & All Articles */}
      <section className="section-padding pt-8">
        <div className="container-narrow mx-auto">
          {/* Category Filter */}
          {displayArticles.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-10">
              {["All", ...Array.from(new Set(displayArticles.map(a => a.category)))].map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all",
                    selectedCategory === category
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          )}

          {/* Articles Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : regularArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {regularArticles.map((article) => (
                <article 
                  key={article.id} 
                  className="group cursor-pointer"
                  onClick={() => openArticle(article)}
                >
                  <div className="bg-card rounded-xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 h-full">
                    {article.imageUrl && (
                      <div className="aspect-video overflow-hidden">
                        <img
                          src={article.imageUrl}
                          alt={article.title.en}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-4 flex flex-col h-full">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                          {article.category}
                        </span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {article.publishedAt.toDate().toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {article.title.en}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-3 flex-1">
                        {article.excerpt.en}
                      </p>
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-xs text-muted-foreground">By {article.author}</span>
                        <ArrowRight className="w-3 h-3 text-primary group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : displayArticles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">News articles and updates will be published here as they become available.</p>
              <p className="text-sm text-muted-foreground">
                For media inquiries or to feature our work, please contact us at{" "}
                <a href="mailto:chaithanya.gaet@gmail.com" className="text-primary hover:underline">
                  chaithanya.gaet@gmail.com
                </a>
              </p>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Note */}
      {!loading && articles.length === 0 && (
        <section className="section-padding pt-0">
          <div className="container-narrow mx-auto">
            <div className="bg-muted/50 rounded-xl p-6 text-center border border-border">
              <p className="text-sm text-muted-foreground">
                For media inquiries or to feature our work, please contact us at{" "}
                <a href="mailto:chaithanya.gaet@gmail.com" className="text-primary hover:underline">
                  chaithanya.gaet@gmail.com
                </a>
              </p>
            </div>
          </div>
        </section>
      )}
      
      {/* Article Detail Modal */}
      {selectedArticle && (
        <ArticleDetailModal
          article={selectedArticle}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      )}
    </Layout>
  );
};

export default News;
