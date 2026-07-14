import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { motion } from "framer-motion";

const animals = [
  {
    name: "Red Panda",
    habitat: "Eastern Himalayas forests (2200-4800m)",
    status: "Endangered",
    statusColor: "bg-red-500",
    fact: "Despite the name, it is not closely related to the giant panda. It's the only living species of the genus Ailurus.",
    gradient: "from-orange-400 to-red-600"
  },
  {
    name: "Great Hornbill",
    habitat: "Tropical primary forests",
    status: "Vulnerable",
    statusColor: "bg-amber-500",
    fact: "State bird of Arunachal Pradesh. Known for its massive yellow and black casque on top of its large bill.",
    gradient: "from-yellow-300 to-amber-600"
  },
  {
    name: "Clouded Leopard",
    habitat: "Dense evergreen forests",
    status: "Vulnerable",
    statusColor: "bg-amber-500",
    fact: "Has the largest canine teeth proportional to body size of any living wild cat.",
    gradient: "from-stone-400 to-slate-700"
  },
  {
    name: "Snow Leopard",
    habitat: "High altitude (3000-5000m)",
    status: "Vulnerable",
    statusColor: "bg-amber-500",
    fact: "Unlike other big cats, snow leopards cannot roar. They have a long, thick tail used for balance and as a blanket.",
    gradient: "from-slate-200 to-slate-400"
  },
  {
    name: "Mithun (Gayal)",
    habitat: "Subtropical rainforests",
    status: "Domesticated/Wild",
    statusColor: "bg-green-500",
    fact: "State animal of Arunachal Pradesh. It holds immense socio-cultural importance for the tribes as a symbol of wealth.",
    gradient: "from-stone-600 to-neutral-900"
  }
];

export default function Wildlife() {
  return (
    <MobileShell>
      <Header title="Wildlife" />
      <div className="p-4 space-y-4">
        {animals.map((animal, i) => (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            key={animal.name}
            className="flex flex-col bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
          >
            <div className={`h-24 w-full bg-gradient-to-r ${animal.gradient} p-4 flex items-end relative`}>
              <div className={`absolute top-4 right-4 text-[10px] font-bold text-white px-2 py-1 rounded-full ${animal.statusColor}`}>
                {animal.status}
              </div>
              <h3 className="text-xl font-bold font-serif text-white drop-shadow-md">{animal.name}</h3>
            </div>
            
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-2 text-sm">
                <span className="shrink-0 pt-0.5">🌿</span>
                <div>
                  <p className="text-xs font-bold text-primary uppercase">Habitat</p>
                  <p className="text-muted-foreground">{animal.habitat}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-2 text-sm bg-muted/50 p-3 rounded-xl border border-border/50">
                <span className="shrink-0 pt-0.5">💡</span>
                <div>
                  <p className="text-xs font-bold text-accent uppercase">Fun Fact</p>
                  <p className="text-foreground/90 leading-snug">{animal.fact}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </MobileShell>
  );
}
