import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { getBilingualGalleryItems, BilingualGalleryItem, getBilingualText } from "@/services/bilingualFirestore";
import { cn } from "@/lib/utils";

const getGalleryCategories = () => [
  { id: "all", label: "All" },
  { id: "events", label: "Events" },
  { id: "programs", label: "Programs" },
  { id: "awards", label: "Awards" },
  { id: "community", label: "Community" },
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [galleryItems, setGalleryItems] = useState<BilingualGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const galleryCategories = getGalleryCategories();

  useEffect(() => {
    const loadGalleryItems = async () => {
      try {
        const items = await getBilingualGalleryItems();
        setGalleryItems(items);
      } catch (error) {
        console.error('Error loading gallery items:', error);
      } finally {
        setLoading(false);
      }
    };

    loadGalleryItems();
  }, []);

  const filteredItems = selectedCategory === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? filteredItems.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === filteredItems.length - 1 ? 0 : prev + 1));
  };

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative section-padding bg-gradient-gallery pt-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-16 left-16 w-64 h-64 bg-gradient-radial-secondary rounded-full blur-3xl opacity-75"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-radial-primary rounded-full blur-3xl opacity-65"></div>
        <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-gradient-radial-accent rounded-full blur-2xl opacity-55"></div>
        
        {/* Additional geometric shapes */}
        <div className="absolute top-40 right-1/2 w-20 h-20 border border-secondary/30 rounded-full"></div>
        <div className="absolute bottom-32 left-1/4 w-12 h-12 bg-primary/15 rounded-full"></div>
        
        <div className="container-narrow mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Moments of Impact
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Gallery
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Explore our journey through images showcasing the positive impact of our programs and the communities we serve.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          {/* Category Filter */}
          {galleryItems.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {galleryCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "px-6 py-2 rounded-full text-sm font-medium transition-all duration-200",
                    selectedCategory === category.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary"
                  )}
                >
                  {category.label}
                </button>
              ))}
            </div>
          )}

          {/* Gallery Grid */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : galleryItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group cursor-pointer overflow-hidden rounded-xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
                  onClick={() => openLightbox(index)}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.imageUrl}
                      alt={getBilingualText(item.title, 'en')}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-1">
                      {getBilingualText(item.title, 'en')}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {getBilingualText(item.description, 'en')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No images available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && filteredItems.length > 0 && (
        <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation */}
          {filteredItems.length > 1 && (
            <>
              <button
                onClick={goToPrevious}
                className="absolute left-4 p-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                <ChevronLeft className="w-10 h-10" />
              </button>
              <button
                onClick={goToNext}
                className="absolute right-4 p-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              >
                <ChevronRight className="w-10 h-10" />
              </button>
            </>
          )}

          {/* Content */}
          <div className="max-w-4xl w-full mx-4">
            <div className="bg-card rounded-xl overflow-hidden">
              <img
                src={filteredItems[currentIndex].imageUrl}
                alt={getBilingualText(filteredItems[currentIndex].title, 'en')}
                className="w-full max-h-[70vh] object-contain"
              />
              <div className="p-6">
                <h3 className="text-2xl font-serif font-semibold text-foreground mb-2">
                  {getBilingualText(filteredItems[currentIndex].title, 'en')}
                </h3>
                <p className="text-muted-foreground">
                  {getBilingualText(filteredItems[currentIndex].description, 'en')}
                </p>
              </div>
            </div>
            <div className="mt-4 text-center">
              <span className="text-primary-foreground/50 text-sm">
                {currentIndex + 1} / {filteredItems.length}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Note */}
      {!loading && galleryItems.length === 0 && (
        <section className="section-padding pt-0">
          <div className="container-narrow mx-auto">
            <div className="bg-muted/50 rounded-xl p-6 text-center border border-border">
              <p className="text-sm text-muted-foreground">
                Photos from our programs and events will be added as they become available.
              </p>
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default Gallery;
