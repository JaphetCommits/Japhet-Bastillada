import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import uxImage from "@/assets/ux.png";
import viewImage from "@/assets/View.svg";
import vipCardImage from "@/assets/vip-card.png";
import one from "@/assets/image1.png";
import two from "@/assets/image2.png";
import three from "@/assets/image3.png";
import four from "@/assets/image4.png";
import five from "@/assets/image5.svg";
import six from "@/assets/image6.png";
import seven from "@/assets/image.png";

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  tags: string[];
  imageUrl: string;
  description: string;
  toolstack: string[];
  span?: "col-span-2" | "row-span-2" | "col-span-2 row-span-2";
  aspectRatio?: "aspect-video" | "aspect-square" | "aspect-[4/5]";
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
    span: "col-span-2 row-span-2",
    aspectRatio: "aspect-square",
  },
  {
    id: "2",
    title: "Mobile App UI",
    category: "UI/UX",
    tags: ["Mobile", "iOS", "Android"],
    imageUrl: viewImage,
    description: "Modern mobile app interface design with focus on user experience and accessibility.",
    toolstack: ["Figma", "Principle", "ProtoPie"],
    aspectRatio: "aspect-[4/5]",
  },
  {
    id: "3",
    title: "VIP Card Experience",
    category: "Graphic Design",
    tags: ["Card Design", "Branding", "Premium"],
    imageUrl: one,
    description: "Luxurious VIP card design with premium finishes and exclusive member benefits presentation.",
    toolstack: ["Figma", "Photoshop", "Illustrator"],
    span: "col-span-2",
    aspectRatio: "aspect-video",
  },
  {
    id: "4",
    title: "Grow Your Social Audience",
    category: "Graphic Design",
    tags: ["Social", "Marketing", "Campaign"],
    imageUrl: two,
    description: "Eye-catching social media marketing campaign design promoting audience growth with interactive social platform integration.",
    toolstack: ["Photoshop", "Illustrator", "After Effects"],
    aspectRatio: "aspect-square",
  },
  {
    id: "5",
    title: "Creative Marketing Agency Brand",
    category: "Graphic Design",
    tags: ["Branding", "Marketing", "Agency"],
    imageUrl: three,
    description: "Bold brand identity and marketing assets for creative agency showcasing dynamic visual language and social engagement.",
    toolstack: ["Figma", "Photoshop", "Illustrator"],
    aspectRatio: "aspect-video",
  },
  {
    id: "6",
    title: "Motion Graphics Reel",
    category: "Motion",
    tags: ["Animation", "Video", "3D"],
    imageUrl: four,
    description: "Showcase of motion graphics work including logo animations and visual effects.",
    toolstack: ["After Effects", "Cinema 4D", "Premiere"],
    span: "row-span-2",
    aspectRatio: "aspect-[4/5]",
  },
  {
    id: "7",
    title: "Icon Set Design",
    category: "Graphic Design",
    tags: ["Icons", "UI", "Vector"],
    imageUrl: seven,
    description: "Custom icon set designed for consistency across multiple applications.",
    toolstack: ["Illustrator", "Figma", "Sketch"],
    aspectRatio: "aspect-square",
  },
  {
    id: "8",
    title: "SaaS Platform Redesign",
    category: "UI/UX",
    tags: ["SaaS", "Redesign", "Enterprise"],
    imageUrl: five,
    description: "Complete redesign of enterprise SaaS platform focusing on improved user workflow.",
    toolstack: ["Figma", "Miro", "React"],
    span: "col-span-2",
    aspectRatio: "aspect-video",
  },
];

const categories = ["All", "UI/UX", "Graphic Design", "Motion"];

interface LightboxProps {
  item: GalleryItem;
  onClose: () => void;
}

function Lightbox({ item, onClose }: LightboxProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative max-w-4xl w-full max-h-[90vh] overflow-auto bg-white dark:bg-[#0a0a0a] rounded-3xl shadow-2xl"
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>

        <div className="relative">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-auto object-cover rounded-t-3xl"
          />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="inline-block px-3 py-1 text-xs font-medium bg-black/5 dark:bg-white/10 text-black dark:text-white rounded-full mb-2">
                {item.category}
              </span>
              <h2 className="text-2xl font-bold text-black dark:text-white">{item.title}</h2>
            </div>
          </div>

          <p className="text-sm text-black/60 dark:text-white/60 mb-6 leading-relaxed">
            {item.description}
          </p>

          <div className="mb-6">
            <h3 className="text-xs font-semibold text-black dark:text-white uppercase tracking-wider mb-3">
              Tools Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {item.toolstack.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1.5 text-xs font-medium text-black/70 dark:text-white/70 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-lg"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 text-xs font-medium text-black/50 dark:text-white/50 bg-black/3 dark:bg-white/3 rounded-lg"
              >
                #{tag}
              </span>
            ))}
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-black dark:bg-white dark:text-black rounded-xl hover:bg-black/80 dark:hover:bg-white/90 transition-colors"
          >
            View Project
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    selectedCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === selectedCategory);

  return (
    <section className="p-5">
      <div className="flex items-center justify-between mb-6">
        <h2 className="section-title">Featured Work</h2>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`relative px-5 py-2.5 text-xs font-medium rounded-full transition-all duration-300 ${
              selectedCategory === category
                ? "text-white"
                : "text-black/60 dark:text-white/60 hover:text-black dark:hover:text-white"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {selectedCategory === category && (
              <motion.div
                className="absolute inset-0 bg-black dark:bg-white rounded-full"
                layoutId="activeFilter"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{category}</span>
          </motion.button>
        ))}
      </div>

      {/* Bento Grid */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]"
        layout
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`${item.span || ""} relative group cursor-pointer overflow-hidden rounded-2xl bg-black/5 dark:bg-white/5`}
              onClick={() => setSelectedItem(item)}
            >
              <div className={`relative w-full h-full ${item.aspectRatio || "aspect-square"}`}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 ease-out" />

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                  <span className="inline-block px-2 py-1 text-[10px] font-medium text-white/80 bg-white/10 backdrop-blur-sm rounded mb-2">
                    {item.category}
                  </span>
                  <h3 className="text-sm font-semibold text-white mb-2">{item.title}</h3>
                  <div className="flex flex-wrap gap-1">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] text-white/60 bg-white/10 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedItem && (
          <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
