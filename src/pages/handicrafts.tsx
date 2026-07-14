import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { motion } from "framer-motion";

const handicrafts = [
  {
    title: "Bamboo Crafts",
    desc: "Baskets, mats, furniture, and musical instruments. Found in almost every household, bamboo is an integral part of tribal life and highly eco-friendly.",
    icon: "🎋",
    gradient: "from-green-100 to-emerald-300"
  },
  {
    title: "Cane Products",
    desc: "Distinctive backpacks (tokris), baskets, and traditional hats worn by Adi and Nyishi tribes. Woven from natural cane found in dense forests.",
    icon: "🧺",
    gradient: "from-amber-100 to-orange-300"
  },
  {
    title: "Handwoven Shawls",
    desc: "Featuring traditional geometric motifs. Apatani and Adi women are skilled weavers, creating unique patterns using cotton and wool.",
    icon: "🧣",
    gradient: "from-rose-100 to-pink-300"
  },
  {
    title: "Traditional Jewellery",
    desc: "Intricate ornaments made of brass beads, shells, and copper. Styles vary vastly by tribe and hold immense ceremonial importance.",
    icon: "📿",
    gradient: "from-blue-100 to-indigo-300"
  },
  {
    title: "Wood Carving",
    desc: "Elaborate masks, totems, and household items. The Wancho tribe of Tirap district is especially famous for intricate animal and human motifs.",
    icon: "🪵",
    gradient: "from-stone-200 to-stone-500"
  }
];

export default function Handicrafts() {
  return (
    <MobileShell>
      <Header title="Handicrafts" />
      <div className="p-4 space-y-4">
        {handicrafts.map((craft, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={craft.title}
            className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm flex"
          >
            <div className={`w-24 shrink-0 bg-gradient-to-br ${craft.gradient} flex items-center justify-center text-4xl`}>
              {craft.icon}
            </div>
            <div className="p-4 flex-1">
              <h3 className="font-bold font-serif mb-2 text-foreground">{craft.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{craft.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </MobileShell>
  );
}
