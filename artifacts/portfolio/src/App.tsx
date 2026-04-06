import { useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Terminal, MapPin, Phone, Mail, Linkedin, Lock, Server, Cpu, Cloud, Award, ExternalLink, Activity } from "lucide-react";
import { SiKalilinux, SiSplunk, SiLinux } from "react-icons/si";

const FADE_IN = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const STAGGER = {
  visible: { transition: { staggerChildren: 0.1 } }
};

export default function App() {
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return (
    <div className="min-h-[100dvh] bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-primary font-mono font-bold">
            <Shield className="w-5 h-5" />
            <span>ANURAG_K.SYS</span>
          </div>
          <div className="hidden md:flex gap-6 text-sm font-mono text-muted-foreground">
            <a href="#about" className="hover:text-primary transition-colors">01. ABOUT</a>
            <a href="#experience" className="hover:text-primary transition-colors">02. EXPERIENCE</a>
            <a href="#skills" className="hover:text-primary transition-colors">03. SKILLS</a>
            <a href="#certifications" className="hover:text-primary transition-colors">04. CERTS</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/hero-bg.png" 
            alt="SOC Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
        </div>
        
        <div className="container relative z-10 mx-auto px-6">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={STAGGER}
            className="max-w-3xl"
          >
            <motion.div variants={FADE_IN} className="flex items-center gap-2 text-primary font-mono mb-4">
              <Activity className="w-4 h-4 animate-pulse" />
              <span>STATUS: SECURE_CONNECTION_ESTABLISHED</span>
            </motion.div>
            
            <motion.h1 variants={FADE_IN} className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
              Anurag K
            </motion.h1>
            
            <motion.h2 variants={FADE_IN} className="text-2xl md:text-3xl text-muted-foreground font-light mb-8">
              Cybersecurity Professional <span className="text-primary">|</span> Threat Intelligence
            </motion.h2>
            
            <motion.div variants={FADE_IN} className="flex flex-wrap gap-4 font-mono text-sm mb-12">
              <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded border border-border">
                <MapPin className="w-4 h-4 text-primary" /> Kannur, Kerala
              </div>
              <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1.5 rounded border border-border">
                <Phone className="w-4 h-4 text-primary" /> +91 6235442509
              </div>
              <a href="mailto:anuragkdr05@gmail.com" className="flex items-center gap-2 bg-secondary/50 hover:bg-secondary px-3 py-1.5 rounded border border-border transition-colors">
                <Mail className="w-4 h-4 text-primary" /> anuragkdr05@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/anurag-k-2a86a663a2" target="_blank" rel="noreferrer" className="flex items-center gap-2 bg-secondary/50 hover:bg-secondary px-3 py-1.5 rounded border border-border transition-colors">
                <Linkedin className="w-4 h-4 text-primary" /> LinkedIn
              </a>
            </motion.div>

            <motion.p variants={FADE_IN} className="text-lg text-muted-foreground leading-relaxed border-l-2 border-primary pl-4">
              Detail-oriented Cybersecurity graduate with strong knowledge of network security, vulnerability assessment, and security monitoring. Eager to contribute to a SOC or security team.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 relative border-t border-border/50">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={STAGGER}
            className="max-w-4xl"
          >
            <motion.h3 variants={FADE_IN} className="text-3xl font-bold mb-12 flex items-center gap-4">
              <span className="text-primary font-mono text-xl">02.</span> Experience
            </motion.h3>

            <motion.div variants={FADE_IN} className="relative pl-8 border-l border-border group">
              <div className="absolute w-4 h-4 bg-background border-2 border-primary rounded-full -left-[9px] top-1 group-hover:bg-primary transition-colors" />
              
              <div className="mb-2 flex flex-col md:flex-row md:items-center justify-between gap-2">
                <h4 className="text-xl font-bold text-foreground">Cyber Security Intern</h4>
                <span className="font-mono text-primary text-sm">Aug 2025 - Present</span>
              </div>
              <div className="text-lg text-muted-foreground mb-4">OneTeam Solution Edtech Pvt. Ltd</div>
              
              <ul className="space-y-3 text-muted-foreground list-disc list-inside marker:text-primary">
                <li>Performed vulnerability assessments and network enumeration using Nessus, OpenVAS, Nmap.</li>
                <li>Conducted web application security testing aligned with OWASP standards.</li>
                <li>Assisted in log analysis, incident investigation, and escalation procedures.</li>
                <li>Supported security assessments across Linux and Windows environments.</li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 relative bg-secondary/20 border-t border-border/50">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={STAGGER}
          >
            <motion.h3 variants={FADE_IN} className="text-3xl font-bold mb-12 flex items-center gap-4">
              <span className="text-primary font-mono text-xl">03.</span> Technical Arsenal
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Web App Security",
                  icon: <Lock className="w-6 h-6 text-primary" />,
                  skills: ["SQL Injection", "XSS", "Authentication Flaws", "OWASP"]
                },
                {
                  title: "Network Security",
                  icon: <Server className="w-6 h-6 text-primary" />,
                  skills: ["TCP/IP", "DNS", "Packet Analysis", "Nmap", "DNS Spoofing"]
                },
                {
                  title: "Penetration Testing",
                  icon: <Terminal className="w-6 h-6 text-primary" />,
                  skills: ["Metasploit", "Nessus", "OpenVAS", "OSINT", "Social Engineering"]
                },
                {
                  title: "SIEM & SOC",
                  icon: <Activity className="w-6 h-6 text-primary" />,
                  skills: ["Wazuh", "Splunk", "IBM QRadar", "Log Analysis", "Event Correlation"]
                },
                {
                  title: "Operating Systems",
                  icon: <Cpu className="w-6 h-6 text-primary" />,
                  skills: ["Linux", "Windows", "CLI", "System Administration"]
                },
                {
                  title: "Cloud & AD",
                  icon: <Cloud className="w-6 h-6 text-primary" />,
                  skills: ["IaaS/PaaS/SaaS", "Active Directory", "User Management"]
                }
              ].map((category, idx) => (
                <motion.div 
                  key={idx}
                  variants={FADE_IN}
                  className="p-6 bg-background border border-border rounded-lg hover:border-primary/50 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-4">
                    {category.icon}
                    <h4 className="font-bold">{category.title}</h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span key={i} className="text-xs font-mono px-2 py-1 bg-secondary text-secondary-foreground rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={FADE_IN} className="mt-12 flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
              <SiKalilinux className="w-12 h-12 hover:text-primary transition-colors" />
              <SiSplunk className="w-12 h-12 hover:text-primary transition-colors" />
              <SiLinux className="w-12 h-12 hover:text-primary transition-colors" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-24 relative border-t border-border/50">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={STAGGER}
            className="max-w-4xl"
          >
            <motion.h3 variants={FADE_IN} className="text-3xl font-bold mb-12 flex items-center gap-4">
              <span className="text-primary font-mono text-xl">04.</span> Certifications & Education
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <motion.div variants={FADE_IN} className="space-y-6">
                <div className="flex gap-4">
                  <div className="mt-1"><Award className="w-6 h-6 text-primary" /></div>
                  <div>
                    <h4 className="font-bold text-lg">Advent of Cyber 2025</h4>
                    <p className="text-muted-foreground">TryHackMe</p>
                    <p className="text-sm font-mono text-primary mt-1">2025</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="mt-1"><Award className="w-6 h-6 text-primary" /></div>
                  <div>
                    <h4 className="font-bold text-lg">Introduction to Cybersecurity</h4>
                    <p className="text-muted-foreground">Cisco Network Academy</p>
                    <p className="text-sm font-mono text-primary mt-1">2026</p>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={FADE_IN} className="p-6 bg-secondary/30 border border-border rounded-lg">
                <h4 className="font-bold text-lg mb-2">Education</h4>
                <div className="mb-1">Plus Two</div>
                <div className="text-muted-foreground">G.H.S.S Munderi</div>
                <div className="text-sm font-mono text-primary mt-2">2022 - 2025</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50 text-center text-sm font-mono text-muted-foreground">
        <div className="container mx-auto px-6">
          <p>SYSTEM_HALTED. LOGGING OUT...</p>
          <p className="mt-2 text-xs opacity-50">&copy; {new Date().getFullYear()} Anurag K. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
