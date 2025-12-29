import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Calendar, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const articles = [
  {
    id: 1,
    title: "CGAE Trust Conducts Free Health Camp in Devalapura",
    date: "December 15, 2024",
    category: "Health",
    summary: "Over 200 villagers benefited from the free medical camp organized in partnership with local healthcare providers. Services included general health checkups, eye examinations, and distribution of medicines.",
    featured: true,
  },
  {
    id: 2,
    title: "Women's Self-Help Group Federation Launched",
    date: "November 28, 2024",
    category: "Women Empowerment",
    summary: "A new federation of 15 women's self-help groups was inaugurated, enabling better access to credit facilities and collective marketing of products.",
    featured: true,
  },
  {
    id: 3,
    title: "Annual Tree Plantation Drive 2024",
    date: "October 10, 2024",
    category: "Environment",
    summary: "1000+ saplings planted across 5 villages as part of our annual environmental conservation initiative. Students and community members participated enthusiastically.",
    featured: false,
  },
  {
    id: 4,
    title: "Vocational Training Graduation Ceremony",
    date: "September 22, 2024",
    category: "Education",
    summary: "25 youth successfully completed tailoring and computer skills training. Certificates were distributed by the local MLA in a ceremony held at the community hall.",
    featured: false,
  },
  {
    id: 5,
    title: "Child Rights Awareness Workshop in Schools",
    date: "August 15, 2024",
    category: "Child Welfare",
    summary: "Interactive workshops conducted in 10 government schools to educate children about their rights and protection mechanisms available to them.",
    featured: false,
  },
  {
    id: 6,
    title: "Blood Donation Camp Organized",
    date: "July 20, 2024",
    category: "Health",
    summary: "In collaboration with District Hospital Hosapete, a blood donation camp was organized where 75 units of blood were collected from volunteers.",
    featured: false,
  },
  {
    id: 7,
    title: "Financial Literacy Program for Rural Women",
    date: "June 5, 2024",
    category: "Women Empowerment",
    summary: "A comprehensive financial literacy program covering banking, savings, and government schemes was conducted for women across 8 villages.",
    featured: false,
  },
  {
    id: 8,
    title: "Legal Aid Camp at Village Panchayat",
    date: "May 12, 2024",
    category: "Legal Awareness",
    summary: "Free legal consultation provided to villagers on issues related to land disputes, domestic matters, and accessing government schemes.",
    featured: false,
  },
];

const categories = ["All", "Health", "Women Empowerment", "Education", "Environment", "Child Welfare", "Legal Awareness"];

const News = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredArticles = selectedCategory === "All" 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  const featuredArticles = articles.filter(a => a.featured);
  const regularArticles = filteredArticles.filter(a => !a.featured || selectedCategory !== "All");

  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-muted/30 pt-32">
        <div className="container-narrow mx-auto">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Updates
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              News & Articles
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Stay updated with our latest activities, program updates, and 
              stories of impact from the field.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Articles */}
      {selectedCategory === "All" && (
        <section className="section-padding pb-0">
          <div className="container-narrow mx-auto">
            <h2 className="text-xl font-serif font-semibold text-foreground mb-6">
              Featured Stories
            </h2>
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {featuredArticles.map((article) => (
                <article 
                  key={article.id}
                  className="bg-card rounded-2xl p-8 border border-border hover:border-primary/30 transition-all card-hover"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
                      {article.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="w-3.5 h-3.5" />
                      {article.date}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-foreground mb-3 leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {article.summary}
                  </p>
                  <button className="inline-flex items-center gap-2 text-primary font-medium text-sm hover:gap-3 transition-all">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Category Filter & All Articles */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((category) => (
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

          {/* Articles Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(selectedCategory === "All" ? regularArticles.filter(a => !a.featured) : regularArticles).map((article) => (
              <article 
                key={article.id}
                className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all card-hover"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-medium rounded-full">
                    {article.category}
                  </span>
                </div>
                <h3 className="text-lg font-serif font-semibold text-foreground mb-2 leading-snug">
                  {article.title}
                </h3>
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground mb-3">
                  <Calendar className="w-3.5 h-3.5" />
                  {article.date}
                </span>
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                  {article.summary}
                </p>
              </article>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No articles found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Note */}
      <section className="section-padding pt-0">
        <div className="container-narrow mx-auto">
          <div className="bg-muted/50 rounded-xl p-6 text-center border border-border">
            <p className="text-sm text-muted-foreground">
              For media inquiries or to feature our work, please contact us at{" "}
              <a href="mailto:cgaetrust@gmail.com" className="text-primary hover:underline">
                cgaetrust@gmail.com
              </a>
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default News;
