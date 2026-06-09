import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function FooterSection() {
  const { ref, variants } = useScrollReveal({ type: "fadeUp" });

  const memberships = [
    {
      title: "Analytics & Artificial Intelligence Association of the Philippines (AAP)",
      icon: "🏢",   
      
      url: "#",
    },
    {
      title: "Philippine Software Industry Association",
      icon: "💼",
      url: "#",
    },
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: "🔗", url: "https://linkedin.com/in/japhet" },
    { name: "GitHub", icon: "⚙️", url: "https://github.com/JaphetCommits" },
    { name: "Instagram", icon: "📸", url: "https://instagram.com/japhet" },
  ];

  const contactActions = [
    {
      title: "Email",
      description: "japhetbas15@gmail.com",
      icon: "✉️",
      href: "mailto:japhetbas15@gmail.com",
    },
    {
      title: "Let's Talk",
      description: "Schedule a Call",
      icon: "📞",
      href: "https://calendly.com/japhet",
    },
    {
      title: "Blog",
      description: "Read my blog",
      icon: "📝",
      href: "https://japhet.dev/blog",
    },
  ];

  return (
    <motion.section
      ref={ref}
      className="p-5"
      initial={variants.initial}
      whileInView={variants.animate}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {/* Main Grid Layout - 4 Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
        
        {/* Column 1 - Memberships */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <h3 className="text-[10px] font-semibold uppercase tracking-widest text-black dark:text-white mb-4 px-0.5">
            A member of
          </h3>
          <div className="space-y-3">
            {memberships.map((member, i) => (
              <motion.a
                key={i}
                href={member.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3 text-[10px] text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors"
                whileHover={{ x: 1 }}
              >
                <span className="text-base mt-0.5 flex-shrink-0 opacity-70">↗</span>
                <span className="leading-snug group-hover:underline">{member.title}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Column 2 - Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.12 }}
        >
          <h3 className="text-[10px] font-semibold uppercase tracking-widest text-black dark:text-white mb-4 px-0.5">
            Social Links
          </h3>
          <div className="space-y-3">
            {socialLinks.map((social, i) => (
              <motion.a
                key={i}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 text-[10px] text-black/70 dark:text-white/70 hover:text-black dark:hover:text-white transition-colors"
                whileHover={{ x: 2 }}
              >
                <span className="text-lg flex-shrink-0">{social.icon}</span>
                <span className="group-hover:underline">{social.name}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Column 3 - Speaking */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.14 }}
        >
          <h3 className="text-[10px] font-semibold uppercase tracking-widest text-black dark:text-white mb-4 px-0.5">
            Speaking
          </h3>
          <p className="text-[10px] text-black/60 dark:text-white/60 leading-relaxed mb-4">
            Available for speaking at events about software development and emerging technologies.
          </p>
          <motion.a
            href="mailto:japhetbas15@gmail.com"
            className="inline-flex items-center gap-2 text-[10px] font-medium text-black dark:text-white hover:gap-3 transition-all"
            whileHover={{ x: 2 }}
          >
            <span>Get in touch</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="flex-shrink-0"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Column 4 - Contact Actions */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.16 }}
          className="space-y-3"
        >
          {contactActions.map((action, i) => (
            <motion.a
              key={i}
              href={action.href}
              className="group flex items-start justify-between gap-3 py-0.5"
              whileHover={{ x: 2 }}
            >
              <div className="flex items-start gap-3 flex-1">
                <span className="text-lg flex-shrink-0 mt-0.5">{action.icon}</span>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-black dark:text-white mb-0.5">
                    {action.title}
                  </p>
                  <p className="text-[10px] text-black/60 dark:text-white/60 group-hover:text-black dark:group-hover:text-white transition-colors">
                    {action.description}
                  </p>
                </div>
              </div>
              <span className="text-lg flex-shrink-0 opacity-40 group-hover:opacity-100 transition-opacity">→</span>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
