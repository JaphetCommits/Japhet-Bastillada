import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  Building2,
  Briefcase,
  Linkedin,
  Github,
  Instagram,
  Mail,
  Phone,
  BookOpen,
  ArrowRight,
  ArrowUpRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function FooterSection() {
  const { ref, variants } = useScrollReveal({ type: "fadeUp" });
  const { toast } = useToast();

  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("mailto:")) {
      const email = href.replace("mailto:", "").split("?")[0];
      navigator.clipboard.writeText(email);
      toast({
        title: "Copied to clipboard",
        description: `${email} has been copied to your clipboard.`,
      });
    }
  };

  const memberships = [
    {
      title: "Analytics & AI Association of the Philippines",
      icon: <Building2 className="w-4 h-4" />,
      url: "#",
    },
    {
      title: "Philippine Software Industry Association",
      icon: <Briefcase className="w-4 h-4" />,
      url: "#",
    },
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: <Linkedin className="w-4 h-4" />, url: "https://www.linkedin.com/in/japhet-bastillada-9035b3325?utm_source=share_via&utm_content=profile&utm_medium=member_ios" },
    { name: "GitHub", icon: <Github className="w-4 h-4" />, url: "https://github.com/JaphetCommits" },
    { name: "Instagram", icon: <Instagram className="w-4 h-4" />, url: "https://instagram.com/japhetbastillada" },
  ];

  const contactActions = [
    {
      title: "Email",
      description: "japhetbas15@gmail.com",
      icon: <Mail className="w-4 h-4" />,
      href: "mailto:japhetbas15@gmail.com",
    },
    {
      title: "Let's Talk",
      description: "Schedule a Call",
      icon: <Phone className="w-4 h-4" />,
      href: "mailto:japhetbas15@gmail.com?subject=Let's%20Schedule%20a%20Call",
      target: "_blank",
    },
    {
      title: "Blog",
      description: "Read my blog",
      icon: <BookOpen className="w-4 h-4" />,
      href: "https://github.com/JaphetCommits",
      target: "_blank",
    },
  ];

  return (
    <motion.footer
      ref={ref}
      className="px-4 sm:px-6 py-8 sm:py-24 sm:mt-12 border-t border-border bg-background"
      initial={variants.initial}
      whileInView={variants.animate}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      <div className="flex flex-col lg:flex-row justify-between gap-10 sm:gap-16 lg:gap-24 mb-10 sm:mb-16 max-w-7xl mx-auto">

        {/* Left Side: Call to Action & Contact Cards */}
        <div className="lg:w-7/12 flex flex-col">
          <motion.h2
            className="text-[2rem] leading-[1.1] sm:text-6xl font-semibold tracking-tighter text-foreground mb-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Let's create something <span className="text-muted-foreground italic">impactful.</span>
          </motion.h2>
          <motion.p
            className="text-sm sm:text-base text-muted-foreground max-w-md mb-6 sm:mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            I'm currently available for freelance projects and full-time roles. If you're looking for a developer to help bring your ideas to life, let's connect.
          </motion.p>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
            {contactActions.map((action, i) => (
              <motion.a
                key={i}
                href={action.href}
                target={action.target}
                rel={action.target ? "noopener noreferrer" : undefined}
                onClick={(e) => handleEmailClick(e as any, action.href)}
                className="group relative flex flex-row sm:flex-col items-center sm:items-stretch sm:justify-between gap-3 sm:gap-0 p-4 sm:p-5 border border-border bg-card hover:border-foreground transition-all duration-300 sm:h-32 overflow-hidden"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 + (i * 0.1) }}
                whileHover={{ y: -2 }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 sm:translate-y-0 sm:top-0 right-0 p-4 opacity-60 sm:opacity-0 group-hover:opacity-100 transform sm:translate-x-2 sm:-translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5 text-foreground" />
                </div>
                <div className="text-muted-foreground group-hover:text-foreground transition-colors duration-300 flex-shrink-0">
                  {action.icon}
                </div>
                <div className="sm:mt-4 min-w-0 pr-8 sm:pr-0">
                  <h4 className="text-[11px] font-mono font-semibold uppercase tracking-wider text-foreground mb-1">
                    {action.title}
                  </h4>
                  <p className="text-[10px] font-mono text-muted-foreground truncate">
                    {action.description}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Right Side: Links & Info */}
        <div className="lg:w-4/12 grid grid-cols-2 gap-6 sm:gap-10">

          {/* Memberships */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <h3 className="text-[10px] font-mono font-semibold uppercase tracking-widest text-foreground mb-5 px-1 border-l-2 border-foreground">
              Memberships
            </h3>
            <div className="space-y-4">
              {memberships.map((member, i) => (
                <motion.a
                  key={i}
                  href={member.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  whileHover={{ x: 2 }}
                >
                  <div className="mt-0.5 flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">
                    {member.icon}
                  </div>
                  <span className="leading-snug group-hover:underline decoration-1 underline-offset-2">{member.title}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Socials & Speaking */}
          <div className="flex flex-col gap-6 sm:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <h3 className="text-[10px] font-mono font-semibold uppercase tracking-widest text-foreground mb-5 px-1 border-l-2 border-foreground">
                Socials
              </h3>
              <div className="space-y-4">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 text-xs text-muted-foreground hover:text-foreground transition-colors"
                    whileHover={{ x: 2 }}
                  >
                    <div className="flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity">
                      {social.icon}
                    </div>
                    <span className="group-hover:underline decoration-1 underline-offset-2">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <h3 className="text-[10px] font-mono font-semibold uppercase tracking-widest text-foreground mb-3 px-1 border-l-2 border-foreground">
                Speaking
              </h3>
              <p className="text-[10px] font-mono text-muted-foreground leading-relaxed mb-3">
                Available for speaking at events on software engineering & design.
              </p>
              <motion.a
                href="mailto:japhetbas15@gmail.com"
                onClick={(e) => handleEmailClick(e as any, "mailto:japhetbas15@gmail.com")}
                className="inline-flex items-center gap-2 text-[10px] font-mono font-medium text-foreground hover:gap-3 transition-all group"
              >
                <span className="group-hover:underline decoration-1 underline-offset-2">Invite me</span>
                <ArrowRight className="w-3.5 h-3.5 flex-shrink-0" />
              </motion.a>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Footer Bottom Bar */}
      <motion.div
        className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-center gap-3 sm:gap-4 pt-6 border-t border-border"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
          © {new Date().getFullYear()} Japhet Bastillada.
        </p>
        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Available for new opportunities
        </div>
      </motion.div>
    </motion.footer>
  );
}
