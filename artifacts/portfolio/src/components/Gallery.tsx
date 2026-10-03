import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import uxImage from "@/assets/ux.png";
import viewImage from "@/assets/View.svg";
import one from "@/assets/image1.png";
import two from "@/assets/image2.png";
import three from "@/assets/image3.png";
import four from "@/assets/image4.png";
import five from "@/assets/image5.svg";
import seven from "@/assets/image.png";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  tags: string[];
  imageUrl: string;
  description: string;
  toolstack: string[];
}

const galleryItems: GalleryItem[] = [
  {
    id: "1",
    title: "Design System Components",
    category: "UI/UX",
    tags: ["Design System", "Components", "UI Kit"],
    imageUrl: uxImage,
    description: "Comprehensive design system with reusable components, color palettes, typography, and interaction patterns for consistent product design.",
    toolstack: ["Figma", "Storybook", "React"],
  },
  {
    id: "2",
    title: "Mobile App UI",
    category: "UI/UX",
    tags: ["Mobile", "iOS", "Android"],
    imageUrl: viewImage,
    description: "Modern mobile app interface design with focus on user experience and accessibility.",
    toolstack: ["Figma", "Principle", "ProtoPie"],
  },
  {
    id: "3",
    title: "VIP Card Experience",
    category: "Graphic Design",
    tags: ["Card Design", "Branding", "Premium"],
    imageUrl: one,
    description: "Luxurious VIP card design with premium finishes and exclusive member benefits presentation.",
    toolstack: ["Figma", "Photoshop", "Illustrator"],
  },
  {
    id: "4",
    title: "Grow Your Social Audience",
    category: "Graphic Design",
    tags: ["Social", "Marketing", "Campaign"],
    imageUrl: two,
    description: "Eye-catching social media marketing campaign design promoting audience growth with interactive social platform integration.",
    toolstack: ["Photoshop", "Illustrator", "After Effects"],
  },
  {
    id: "5",
    title: "Creative Marketing Agency Brand",
    category: "Graphic Design",
    tags: ["Branding", "Marketing", "Agency"],
    imageUrl: three,
    description: "Bold brand identity and marketing assets for creative agency showcasing dynamic visual language and social engagement.",
    toolstack: ["Figma", "Photoshop", "Illustrator"],
  },
  {
    id: "6",
    title: "Motion Graphics Reel",
    category: "Motion",
    tags: ["Animation", "Video", "3D"],
    imageUrl: four,
    description: "Showcase of motion graphics work including logo animations and visual effects.",
    toolstack: ["After Effects", "Cinema 4D", "Premiere"],
  },
  {
    id: "7",
    title: "Icon Set Design",
    category: "Graphic Design",
    tags: ["Icons", "UI", "Vector"],
    imageUrl: seven,
    description: "Custom icon set designed for consistency across multiple applications.",
    toolstack: ["Illustrator", "Figma", "Sketch"],
  },
  {
    id: "8",
    title: "SaaS Platform Redesign",
    category: "UI/UX",
    tags: ["SaaS", "Redesign", "Enterprise"],
    imageUrl: five,
    description: "Complete redesign of enterprise SaaS platform focusing on improved user workflow.",
    toolstack: ["Figma", "Miro", "React"],
  },
];

const categories = ["All", "UI/UX", "Graphic Design", "Motion"];
const INITIAL_COUNT = 4;


export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  const displayedItems = showAll ? filteredItems : filteredItems.slice(0, INITIAL_COUNT);

  return (
    <section className="p-4 sm:p-5">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <h2 className="section-title">Featured Work</h2>
          <span className="text-[10px] font-mono text-muted-foreground px-1.5 py-0.2 border border-border">
            {filteredItems.length}
          </span>
        </div>

        {/* Minimal Category Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setShowAll(false);
              }}
              className={`px-2.5 py-1 text-[11px] font-mono transition-colors border ${
                selectedCategory === category
                  ? "border-foreground bg-foreground text-background font-medium"
                  : "border-border text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Fixed Dimension Grid (Compact & Minimal) */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        layout
      >
        <AnimatePresence mode="popLayout">
          {displayedItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, delay: index * 0.03 }}
              className="relative group cursor-pointer overflow-hidden border border-border bg-card hover:border-foreground transition-colors duration-200"
              onClick={() => setSelectedItem(item)}
            >
              {/* Fixed Dimension Aspect Container */}
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-103"
                  loading="lazy"
                />

                {/* Minimal Dark Gradient Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200" />

                {/* Minimal Bottom Info Strip */}
                <div className="absolute inset-x-0 bottom-0 p-3 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider block mb-0.5">
                      {item.category}
                    </span>
                    <h3 className="text-[12px] font-semibold text-foreground truncate group-hover:underline decoration-1 underline-offset-2">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-[11px] text-muted-foreground opacity-60 group-hover:opacity-100 group-hover:text-foreground transition-opacity shrink-0 font-mono">
                    ↗
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Show More / Show Less Toggle to Keep Space */}
      {filteredItems.length > INITIAL_COUNT && (
        <div className="mt-3.5 flex justify-center">
          <button
            onClick={() => setShowAll((v) => !v)}
            className="view-all-link px-3 py-1.5 border border-border hover:border-foreground bg-muted/40 text-[11px] font-mono flex items-center gap-1.5 transition-colors"
          >
            {showAll ? "Show Less" : `View All (${filteredItems.length})`}
            <motion.svg
              width="9"
              height="9"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              animate={{ rotate: showAll ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <path d="M6 9l6 6 6-6" />
            </motion.svg>
          </button>
        </div>
      )}

      {/* Minimal Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            key="lightbox-overlay"
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-background/85 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              key="lightbox-content"
              className="relative max-w-2xl w-full max-h-[90dvh] overflow-y-auto bg-card border border-border shadow-2xl"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 w-10 h-10 sm:w-8 sm:h-8 flex items-center justify-center bg-background/80 hover:bg-background border border-border text-foreground transition-colors"
                aria-label="Close dialog"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>

              <div className="relative w-full bg-muted overflow-hidden border-b border-border flex items-center justify-center">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.title}
                  className="w-full max-h-[60dvh] object-contain"
                />
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground px-2 py-0.5 border border-border bg-muted/50">
                    {selectedItem.category}
                  </span>
                </div>
                
                <h2 className="text-base sm:text-lg font-semibold text-foreground mb-2">
                  {selectedItem.title}
                </h2>

                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  {selectedItem.description}
                </p>

                <div className="mb-4">
                  <h3 className="text-[10px] font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
                    Tools Used
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedItem.toolstack.map((tool) => (
                      <span
                        key={tool}
                        className="px-2 py-0.5 text-[10px] font-mono text-foreground bg-muted border border-border"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border">
                  {selectedItem.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] font-mono text-muted-foreground"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
