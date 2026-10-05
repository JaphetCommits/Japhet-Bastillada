import { motion } from "framer-motion";
import { 
  Award, BrainCircuit, Code, Cloud, PenTool, Smartphone, Monitor, 
  Server, Shield, Network, Database, CreditCard, Terminal, Coffee, 
  Box, Lock, Users, Activity, Cpu, Layers, MessageSquare, GitBranch, 
  Globe, Settings, LayoutTemplate, FileCode
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from "@/components/ui/dialog";

const allCerts = [
  { name: "Huawei Developer Expert", org: "Huawei", icon: <Award className="w-4 h-4" /> },
  { name: "Generative AI Leader", org: "Google", icon: <BrainCircuit className="w-4 h-4" /> },
  { name: "Software Engineering", org: "TechZone", icon: <Code className="w-4 h-4" /> },
  { name: "AWS Certified Cloud Practitioner", org: "Amazon Web Services", icon: <Cloud className="w-4 h-4" /> },
  { name: "UX Design Professional Certificate", org: "Google", icon: <PenTool className="w-4 h-4" /> },
  { name: "Responsive Web Design", org: "freeCodeCamp", icon: <Smartphone className="w-4 h-4" /> },
  { name: "Meta Front-End Developer", org: "Meta", icon: <Monitor className="w-4 h-4" /> },
  { name: "Certified Kubernetes Administrator (CKA)", org: "CNCF", icon: <Server className="w-4 h-4" /> },
  { name: "Microsoft Certified: Azure Fundamentals", org: "Microsoft", icon: <Cloud className="w-4 h-4" /> },
  { name: "CompTIA Security+", org: "CompTIA", icon: <Shield className="w-4 h-4" /> },
  { name: "Cisco Certified Network Associate (CCNA)", org: "Cisco", icon: <Network className="w-4 h-4" /> },
  { name: "MongoDB Node.js Developer Path", org: "MongoDB", icon: <Database className="w-4 h-4" /> },
  { name: "Stripe Certified Professional Developer", org: "Stripe", icon: <CreditCard className="w-4 h-4" /> },
  { name: "Red Hat Certified System Administrator", org: "Red Hat", icon: <Terminal className="w-4 h-4" /> },
  { name: "Oracle Certified Professional: Java SE 17", org: "Oracle", icon: <Coffee className="w-4 h-4" /> },
  { name: "HashiCorp Certified: Terraform Associate", org: "HashiCorp", icon: <Box className="w-4 h-4" /> },
  { name: "Certified Ethical Hacker (CEH)", org: "EC-Council", icon: <Lock className="w-4 h-4" /> },
  { name: "Professional Scrum Master I (PSM I)", org: "Scrum.org", icon: <Users className="w-4 h-4" /> },
  { name: "ITIL 4 Foundation Certification", org: "Axelos", icon: <Activity className="w-4 h-4" /> },
  { name: "Salesforce Certified Platform Developer", org: "Salesforce", icon: <Cpu className="w-4 h-4" /> },
  { name: "Docker Certified Associate (DCA)", org: "Docker", icon: <Layers className="w-4 h-4" /> },
  { name: "Twilio Verify/Messaging Developer", org: "Twilio", icon: <MessageSquare className="w-4 h-4" /> },
  { name: "GraphQL Associate Developer", org: "Apollo", icon: <GitBranch className="w-4 h-4" /> },
  { name: "Databricks Data Engineer Associate", org: "Databricks", icon: <Database className="w-4 h-4" /> },
  { name: "Google Cloud Professional Architect", org: "Google", icon: <Globe className="w-4 h-4" /> },
  { name: "Linux Professional Institute Certification", org: "LPI", icon: <Settings className="w-4 h-4" /> },
  { name: "Figma UI/UX Design Essentials", org: "Udemy", icon: <LayoutTemplate className="w-4 h-4" /> },
  { name: "PostgreSQL Database Administrator", org: "Neon", icon: <FileCode className="w-4 h-4" /> },
];

const INITIAL_COUNT = 3;

export default function RecentCertifications() {
  const displayed = allCerts.slice(0, INITIAL_COUNT);

  return (
    <section className="p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="section-title">Recent Certifications</h2>
        <Dialog>
          <DialogTrigger asChild>
            <button className="view-all-link flex items-center gap-1 group">
              View All
              <motion.svg
                width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                className="transition-transform group-hover:translate-x-0.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </motion.svg>
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-3xl bg-[hsl(var(--card))] border-[hsl(var(--border))] max-h-[85vh] flex flex-col p-4 sm:p-6">
            <DialogHeader className="mb-2 shrink-0">
              <DialogTitle className="text-lg font-semibold text-[hsl(var(--foreground))]">All Certifications</DialogTitle>
              <DialogDescription className="text-sm text-[hsl(var(--muted-foreground))]">
                A comprehensive overview of my professional certifications and continuous learning.
              </DialogDescription>
            </DialogHeader>
            <div className="flex-1 overflow-y-auto pr-2 -mr-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {allCerts.map((cert) => (
                  <div
                    key={cert.name}
                    className="flex items-start gap-3 p-3 rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))] hover:bg-[hsl(var(--accent))] hover:text-[hsl(var(--accent-foreground))] transition-colors group cursor-default"
                  >
                    <div
                      className="text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--accent-foreground))] transition-colors shrink-0 mt-0.5"
                    >
                      {cert.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold leading-snug mb-1 text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--accent-foreground))]">{cert.name}</p>
                      <p className="text-[10px] text-[hsl(var(--muted-foreground))] group-hover:text-[hsl(var(--accent-foreground))]/70 truncate">{cert.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <div className="space-y-3.5">
        {displayed.map((cert, i) => (
          <motion.div
            key={cert.name}
            className="flex items-center gap-3.5 cursor-default p-2 transition-colors duration-300 rounded-md overflow-hidden"
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.3 }}
            whileHover={{ 
              x: 4,
              backgroundColor: "hsl(var(--muted))"
            }}
          >
            <div
              className="cert-icon text-[hsl(var(--muted-foreground))] font-bold text-[13px] rounded flex items-center justify-center shrink-0"
              style={{ 
                filter: "none",
                background: "hsl(var(--muted))",
                border: "1px solid hsl(var(--border))",
                width: "32px",
                height: "32px"
              }}
            >
              {cert.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-medium text-[hsl(var(--foreground))] truncate">{cert.name}</p>
              <p className="text-[11px] text-[hsl(var(--muted-foreground))] truncate">{cert.org}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
