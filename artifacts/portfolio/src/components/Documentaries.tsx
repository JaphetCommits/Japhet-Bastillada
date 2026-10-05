import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";
import imgDesignThinking101 from "@/assets/DOST  SIDLAK TBI Startup 101 Design Thinkingjpg.jpg";
import imgReversePitching from "@/assets/DOST  SIDLAK TBI reverse pitching.jpg";
import imgWordPress from "@/assets/DOST SIDLAK TBI LUNCH WORD PRESS SITE SESSION 1.jpg";
import imgPitchingFundamentals from "@/assets/DOST SIDLAK TBI STARTUP 101 session 4 pitching fundamentals.jpg";
import imgWebDev from "@/assets/DOST SIDLAK TBI WEBDEV SESSION 4.jpg";
import imgF2FDay1 from "@/assets/DOST SIDLAK TBI face to face design thinking with risty collado(speaker) day 1.jpg";
import imgF2FDay2 from "@/assets/DOST SIDLAK TBI face to face design thinking with risty collado(speaker) day 2.jpg";
import imgCertificate from "@/assets/DOST SIDLAK TBI face to face design thinking with risty collado(speaker) recieving certificate.jpg";
import imgN8n from "@/assets/DOST SIDLAK TBI n8n SESSION 3.jpg";
import imgBusinessModel from "@/assets/DOST SIDLAK TBI startup 101 BUsiness model canvas.jpg";
import imgFinancial from "@/assets/DOST SIDLAK TBI startup 101 financial projection.jpg";
import imgRuralBank from "@/assets/rural bank of labason meeting.jpg";
import imgYFAll from "@/assets/DURING THE YOUNG FARMERS COMPETITION(All guest and participants grou pic).jpg";
import imgYFPitching from "@/assets/DURING THE YOUNG FARMERS COMPETITION(MY PICTURE DURING PITCHING).jpg";
import imgYFTeam from "@/assets/DURING THE YOUNG FARMERS COMPETITION(MY TEAM).jpg";
import imgDevCert from "@/assets/DEVELOPERS PICTURE HOLDING CERTIFICATE FOR SUCCESSFULLY DEVELOPING THE (SSG VOTING SYSTEM OF JRMSU).jpg";
import imgRstw1 from "@/assets/EXHIBITOR DURING THE RSTW  (1).jpg";
import imgRstw2 from "@/assets/EXHIBITOR DURING THE RSTW  (2).jpg";
import imgRstw3 from "@/assets/EXHIBITOR DURING THE RSTW  (3).jpg";
import imgRstw4 from "@/assets/EXHIBITOR DURING THE RSTW  (4).jpg";
import imgHugna from "@/assets/HUGNA REVERSE PITCHING(COMPETITION).png";
import imgDayongJourney from "@/assets/PLATFORM DAYONG JOURNY.jpg";
import imgStartTalk1 from "@/assets/STARTTALK WITH SUCCESFUL STUDENT LEADERS (1).jpg";
import imgStartTalk2 from "@/assets/STARTTALK WITH SUCCESFUL STUDENT LEADERS (2).jpg";
import imgStartTalk3 from "@/assets/STARTTALK WITH SUCCESFUL STUDENT LEADERS (3).jpg";
import imgStartTalk4 from "@/assets/STARTTALK WITH SUCCESFUL STUDENT LEADERS (4).jpg";
import imgIncubation from "@/assets/STARTUP INCUBATION FACILITY IN TAMPILISAN ZAMBOANGA DEL NORTE.jpg";
import imgPitchLab1 from "@/assets/TECHTOPIA PITCH LAB COMPETITION (1).jpg";
import imgPitchLab2 from "@/assets/TECHTOPIA PITCH LAB COMPETITION (2).jpg";
import imgPitchLab3 from "@/assets/TECHTOPIA PITCH LAB COMPETITION (3).jpg";

interface DocumentaryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

const documentaries: DocumentaryItem[] = [
  {
    id: "1",
    title: "Startup 101: Design Thinking",
    category: "DOST SIDLAK TBI",
    imageUrl: imgDesignThinking101,
    description: "Brainstorming and conceptualizing ideas during the Startup 101 Design Thinking session.",
  },
  {
    id: "2",
    title: "Reverse Pitching",
    category: "DOST SIDLAK TBI",
    imageUrl: imgReversePitching,
    description: "Engaging in reverse pitching exercises to understand problem statements from different perspectives.",
  },
  {
    id: "3",
    title: "WordPress Site Session",
    category: "Web Development",
    imageUrl: imgWordPress,
    description: "Session 1 of launching a WordPress site, covering the basics of content management.",
  },
  {
    id: "4",
    title: "Pitching Fundamentals",
    category: "DOST SIDLAK TBI",
    imageUrl: imgPitchingFundamentals,
    description: "Session 4 of Startup 101 focusing on the core fundamentals of delivering a successful pitch.",
  },
  {
    id: "5",
    title: "WebDev Session 4",
    category: "Web Development",
    imageUrl: imgWebDev,
    description: "Deep dive into web development concepts and hands-on coding practice.",
  },
  {
    id: "6",
    title: "Design Thinking Face-to-Face Day 1",
    category: "Workshop",
    imageUrl: imgF2FDay1,
    description: "Day 1 of the face-to-face Design Thinking workshop with speaker Risty Collado.",
  },
  {
    id: "7",
    title: "Design Thinking Face-to-Face Day 2",
    category: "Workshop",
    imageUrl: imgF2FDay2,
    description: "Day 2 of the face-to-face Design Thinking workshop with speaker Risty Collado.",
  },
  {
    id: "8",
    title: "Receiving Certificate",
    category: "Achievement",
    imageUrl: imgCertificate,
    description: "Receiving the certificate of completion for the Design Thinking workshop from Risty Collado.",
  },
  {
    id: "9",
    title: "n8n Session 3",
    category: "Automation",
    imageUrl: imgN8n,
    description: "Learning about workflow automation and integrations during n8n Session 3.",
  },
  {
    id: "10",
    title: "Business Model Canvas",
    category: "DOST SIDLAK TBI",
    imageUrl: imgBusinessModel,
    description: "Drafting the Business Model Canvas as part of the Startup 101 program.",
  },
  {
    id: "11",
    title: "Financial Projections",
    category: "DOST SIDLAK TBI",
    imageUrl: imgFinancial,
    description: "Planning and analyzing financial projections for startup ventures.",
  },
  {
    id: "12",
    title: "Rural Bank of Labason Meeting",
    category: "Meeting",
    imageUrl: imgRuralBank,
    description: "Strategic meeting with the Rural Bank of Labason.",
  },
  {
    id: "13",
    title: "Young Farmers Competition - Pitching",
    category: "Competition",
    imageUrl: imgYFPitching,
    description: "Pitching our innovative ideas during the Young Farmers Competition.",
  },
  {
    id: "14",
    title: "Young Farmers Competition - Team",
    category: "Competition",
    imageUrl: imgYFTeam,
    description: "My amazing team at the Young Farmers Competition.",
  },
  {
    id: "15",
    title: "Young Farmers Competition - Group",
    category: "Competition",
    imageUrl: imgYFAll,
    description: "Group picture with all guests and participants at the Young Farmers Competition.",
  },
  {
    id: "16",
    title: "SSG Voting System Developers",
    category: "Achievement",
    imageUrl: imgDevCert,
    description: "Receiving our certificates after successfully developing the SSG Voting System for JRMSU.",
  },
  {
    id: "17",
    title: "RSTW Exhibitor 1",
    category: "Exhibition",
    imageUrl: imgRstw1,
    description: "Showcasing our innovations as exhibitors during the RSTW.",
  },
  {
    id: "18",
    title: "RSTW Exhibitor 2",
    category: "Exhibition",
    imageUrl: imgRstw2,
    description: "Engaging with attendees at our booth during the RSTW exhibition.",
  },
  {
    id: "19",
    title: "RSTW Exhibitor 3",
    category: "Exhibition",
    imageUrl: imgRstw3,
    description: "Demonstrating our tech solutions at the Regional Science and Technology Week.",
  },
  {
    id: "20",
    title: "RSTW Exhibitor 4",
    category: "Exhibition",
    imageUrl: imgRstw4,
    description: "Group photo during our time as exhibitors at RSTW.",
  },
  {
    id: "21",
    title: "Hugna Reverse Pitching",
    category: "Competition",
    imageUrl: imgHugna,
    description: "Presenting during the Hugna Reverse Pitching Competition.",
  },
  {
    id: "22",
    title: "Dayong Platform Journey",
    category: "Startup Journey",
    imageUrl: imgDayongJourney,
    description: "Documenting the journey of building the Dayong Platform.",
  },
  {
    id: "23",
    title: "StartTalk: Student Leaders 1",
    category: "Leadership",
    imageUrl: imgStartTalk1,
    description: "Sharing insights during StartTalk with successful student leaders.",
  },
  {
    id: "24",
    title: "StartTalk: Student Leaders 2",
    category: "Leadership",
    imageUrl: imgStartTalk2,
    description: "Engaging panel discussion at StartTalk.",
  },
  {
    id: "25",
    title: "StartTalk: Student Leaders 3",
    category: "Leadership",
    imageUrl: imgStartTalk3,
    description: "Networking with other student leaders during StartTalk.",
  },
  {
    id: "26",
    title: "StartTalk: Student Leaders 4",
    category: "Leadership",
    imageUrl: imgStartTalk4,
    description: "Group photo commemorating the StartTalk event.",
  },
  {
    id: "27",
    title: "Startup Incubation Facility",
    category: "Incubation",
    imageUrl: imgIncubation,
    description: "Our workspace at the Startup Incubation Facility in Tampilisan, Zamboanga del Norte.",
  },
  {
    id: "28",
    title: "TECHTOPIA Pitch Lab 1",
    category: "Competition",
    imageUrl: imgPitchLab1,
    description: "Pitching our startup ideas at the TECHTOPIA Pitch Lab Competition.",
  },
  {
    id: "29",
    title: "TECHTOPIA Pitch Lab 2",
    category: "Competition",
    imageUrl: imgPitchLab2,
    description: "Answering judges' questions during TECHTOPIA Pitch Lab.",
  },
  {
    id: "30",
    title: "TECHTOPIA Pitch Lab 3",
    category: "Competition",
    imageUrl: imgPitchLab3,
    description: "Celebrating our successful pitch at TECHTOPIA Pitch Lab.",
  },
];


// Duplicate the items for seamless infinite scroll
const marqueeItems = [...documentaries, ...documentaries];

export default function Documentaries() {
  const [selectedItem, setSelectedItem] = useState<DocumentaryItem | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="p-4 sm:p-5 overflow-hidden">
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
          .animate-marquee:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h2 className="section-title">Documentaries</h2>
          <span className="text-[10px] font-mono text-muted-foreground px-1.5 py-0.2 border border-border">
            {documentaries.length}
          </span>
        </div>
      </div>

      {/* Infinite Row Gallery Container */}
      <div 
        className="relative flex overflow-hidden w-full -mx-4 px-4 sm:-mx-5 sm:px-5"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div 
            className="flex gap-3 sm:gap-4 min-w-max animate-marquee"
            style={{ animationPlayState: isHovered ? 'paused' : 'running' }}
          >
            {marqueeItems.map((item, index) => (
              <motion.div
                key={`${item.id}-${index}`}
                className="relative group cursor-pointer overflow-hidden border border-border bg-card hover:border-foreground transition-colors duration-200 w-[220px] sm:w-[320px] shrink-0"
                onClick={() => setSelectedItem(item)}
                whileHover={{ y: -4 }}
              >
                {/* Fixed Dimension Aspect Container */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-muted">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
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
          </div>
        </div>

      {/* View All Dialog */}
      <div className="mt-4 flex justify-center">
        <Dialog>
          <DialogTrigger asChild>
            <button
              className="view-all-link px-3 py-1.5 border border-border hover:border-foreground bg-muted/40 text-[11px] font-mono flex items-center gap-1.5 transition-colors group"
            >
              View All ({documentaries.length})
              <motion.svg
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="transition-transform group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </motion.svg>
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-4xl bg-[hsl(var(--card))] border-[hsl(var(--border))] max-h-[85vh] flex flex-col p-4 sm:p-6">
            <DialogHeader className="mb-2 shrink-0">
              <DialogTitle className="text-lg font-semibold text-[hsl(var(--foreground))]">All Documentaries</DialogTitle>
              <DialogDescription className="text-sm text-[hsl(var(--muted-foreground))]">
                A visual journey of my projects, competitions, and experiences.
              </DialogDescription>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto pr-2 -mr-2 pb-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {documentaries.map((item, index) => (
                  <motion.div
                    key={`doc-modal-${item.id}-${index}`}
                    className="relative group cursor-pointer overflow-hidden border border-border bg-card hover:border-foreground transition-colors duration-200 shrink-0"
                    onClick={() => setSelectedItem(item)}
                    whileHover={{ y: -2 }}
                  >
                    <div className="relative w-full aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/25 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200" />
                      <div className="absolute inset-x-0 bottom-0 p-3 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wider block mb-0.5">
                            {item.category}
                          </span>
                          <h3 className="text-[12px] font-semibold text-foreground truncate group-hover:underline decoration-1 underline-offset-2">
                            {item.title}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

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

              <div className="relative w-full bg-black/90 overflow-hidden border-b border-border flex items-center justify-center">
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

                <p className="text-xs text-muted-foreground leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
