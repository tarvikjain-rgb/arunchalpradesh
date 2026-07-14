import { useState } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { ChevronDown, FileText, CheckCircle, Lightbulb } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = [
  {
    id: "intro",
    title: "Introduction",
    icon: FileText,
    content: "Arunachal Explorer AI is a comprehensive digital platform designed to showcase the rich cultural heritage, biodiversity, and tourism potential of Arunachal Pradesh, India's largest northeastern state. It aims to bridge the information gap and serve as a modern, interactive guide for students, researchers, and travelers."
  },
  {
    id: "research",
    title: "Research & Methodology",
    icon: Lightbulb,
    content: "Our research drew from government tourism data, anthropological studies by reputed scholars, and firsthand accounts. We curated verified information covering the state's 26 districts, 26+ recognized major tribes, diverse languages, and unique ecological zones (ranging from subtropical forests to alpine tundras)."
  },
  {
    id: "objectives",
    title: "Project Objectives",
    icon: CheckCircle,
    content: `• Promote awareness of Arunachal Pradesh's immense cultural diversity\n• Provide AI-powered exploration tools (Chatbot, Recommendations)\n• Create an engaging educational experience through interactive quizzes\n• Support responsible eco-tourism by highlighting guidelines\n• Digitally preserve tribal knowledge and indigenous practices`
  },
  {
    id: "ai",
    title: "AI Integration",
    icon: Lightbulb,
    content: "The AI features in this app use a curated knowledge base of verified facts. 'Aru AI', the built-in chatbot, uses intelligent predefined responses to answer common queries. The recommendation engine cross-references user travel preferences with destination attributes to provide tailored results, acting as a digital travel agent."
  },
  {
    id: "outcomes",
    title: "Learning Outcomes",
    icon: CheckCircle,
    content: "Through building this project, our team gained expertise in:\n• Frontend architecture and state management (React)\n• Mobile-first UI/UX design principles\n• Complex state persistence using localStorage\n• Cultural research methodology and data verification\n• Designing accessible and immersive user interfaces"
  }
];

export default function Docs() {
  const [expandedId, setExpandedId] = useState<string>("intro");

  return (
    <MobileShell>
      <Header title="Project Documentation" />
      
      <div className="p-4 space-y-4">
        
        <div className="bg-primary/10 border border-primary/20 p-5 rounded-3xl mb-6 text-center">
          <h2 className="text-xl font-serif font-bold text-primary mb-2">School Competition Project</h2>
          <p className="text-sm text-foreground/80">
            A submission showcasing the integration of technology, design, and cultural preservation.
          </p>
        </div>

        {sections.map((sec) => (
          <div 
            key={sec.id}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
          >
            <button 
              onClick={() => setExpandedId(expandedId === sec.id ? "" : sec.id)}
              className="w-full p-4 flex items-center justify-between text-left hover:bg-muted/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                  <sec.icon className="w-4 h-4" />
                </div>
                <h3 className="font-bold text-sm">{sec.title}</h3>
              </div>
              <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", expandedId === sec.id && "rotate-180")} />
            </button>
            
            {expandedId === sec.id && (
              <div className="px-4 pb-4 pt-1 border-t border-border/50">
                <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-line">
                  {sec.content}
                </p>
              </div>
            )}
          </div>
        ))}
        
        <div className="mt-8 text-center text-xs text-muted-foreground pb-8">
          <p>Built with React, Tailwind CSS, and Framer Motion.</p>
          <p className="mt-1">© 2024 Arunachal Explorer Team</p>
        </div>

      </div>
    </MobileShell>
  );
}
