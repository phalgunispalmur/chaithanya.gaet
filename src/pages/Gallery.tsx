import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { X, ChevronLeft, ChevronRight, Award } from "lucide-react";
import { cn } from "@/lib/utils";

const galleryCategories = [
  { id: "all", label: "All" },
  { id: "events", label: "Events" },
  { id: "programs", label: "Programs" },
  { id: "awards", label: "Awards" },
];

const galleryItems = [
  {
    id: 1,
    category: "events",
    title: "Health Camp 2024",
    description: "Free medical camp conducted at Devalapura village",
  },
  {
    id: 2,
    category: "programs",
    title: "Women SHG Meeting",
    description: "Monthly meeting of women's self-help groups",
  },
  {
    id: 3,
    category: "events",
    title: "Tree Plantation Drive",
    description: "Annual tree plantation with community participation",
  },
  {
    id: 4,
    category: "awards",
    title: "Recognition Ceremony",
    description: "Award received for excellence in rural development",
  },
  {
    id: 5,
    category: "programs",
    title: "Vocational Training",
    description: "Youth learning tailoring skills at our training center",
  },
  {
    id: 6,
    category: "events",
    title: "Blood Donation Camp",
    description: "Successful blood donation drive in Hosapete",
  },
  {
    id: 7,
    category: "programs",
    title: "School Support Program",
    description: "Distribution of educational materials to students",
  },
  {
    id: 8,
    category: "awards",
    title: "Community Service Award",
    description: "Recognition for outstanding community service",
  },
  {
    id: 9,
    category: "events",
    title: "Legal Awareness Camp",
    description: "Legal literacy session at village panchayat",
  },
];

// Placeholder colors for gallery items (since we can't generate 9 images)
const placeholderColors = [
  "bg-primary/20",
  "bg-secondary/20",
  "bg-primary/15",
  "bg-secondary/15",
  "bg-primary/25",
  "bg-secondary/25",
  "bg-primary/10",
  "bg-secondary/10",
  "bg-primary/30",
];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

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
      <section className="section-padding bg-muted/30 pt-32">
        <div className="container-narrow mx-auto">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Our Journey
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Photo Gallery
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A visual journey through our programs, events, and the communities 
              we serve. Each image tells a story of positive change.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {galleryCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-all",
                  selectedCategory === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                )}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                onClick={() => openLightbox(index)}
                className={cn(
                  "group relative aspect-square rounded-xl overflow-hidden cursor-pointer transition-all hover:shadow-hover",
                  placeholderColors[item.id - 1]
                )}
              >
                {/* Placeholder content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                  {item.category === "awards" ? (
                    <Award className="w-12 h-12 text-foreground/20 mb-2" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-foreground/10 mb-2" />
                  )}
                  <span className="text-xs text-foreground/40 text-center">
                    {item.title}
                  </span>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4">
                  <h4 className="text-primary-foreground font-semibold text-center mb-2">
                    {item.title}
                  </h4>
                  <p className="text-primary-foreground/70 text-xs text-center">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No images found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-foreground/95 flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-primary-foreground/70 hover:text-primary-foreground transition-colors"
          >
            <X className="w-8 h-8" />
          </button>

          {/* Navigation */}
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

          {/* Content */}
          <div className="max-w-4xl w-full mx-4">
            <div 
              className={cn(
                "aspect-video rounded-xl flex items-center justify-center",
                placeholderColors[filteredItems[currentIndex].id - 1]
              )}
            >
              <div className="text-center p-8">
                <h3 className="text-2xl font-serif font-semibold text-foreground mb-2">
                  {filteredItems[currentIndex].title}
                </h3>
                <p className="text-muted-foreground">
                  {filteredItems[currentIndex].description}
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
      <section className="section-padding pt-0">
        <div className="container-narrow mx-auto">
          <div className="bg-muted/50 rounded-xl p-6 text-center border border-border">
            <p className="text-sm text-muted-foreground">
              More photos from our recent events and programs are being added regularly. 
              Follow us on social media for real-time updates.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Gallery;
