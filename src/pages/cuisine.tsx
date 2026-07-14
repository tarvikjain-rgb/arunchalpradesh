import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { motion } from "framer-motion";

const foodItems = [
  {
    name: "Momos",
    desc: "Steamed dumplings with meat or veg filling. A popular Tibetan influence.",
    ingredients: "Wheat flour, meat/cabbage, ginger, garlic, onion",
    type: "Both",
    gradient: "from-orange-100 to-amber-300"
  },
  {
    name: "Thukpa",
    desc: "Hearty Tibetan noodle soup in meat broth; very popular in cold regions.",
    ingredients: "Egg noodles, meat, seasonal vegetables, spices",
    type: "Both",
    gradient: "from-yellow-100 to-orange-300"
  },
  {
    name: "Pika Pila",
    desc: "Famous traditional pickle made from fermented bamboo shoots and pork fat.",
    ingredients: "Fermented bamboo shoot, pork fat, king chilly",
    type: "Non-Veg",
    gradient: "from-red-100 to-rose-400"
  },
  {
    name: "Lukter",
    desc: "Smoked meat (usually pork or beef) tossed with dry red chili flakes. Intensely flavorful.",
    ingredients: "Smoked meat, bhut jolokia (king chili)",
    type: "Non-Veg",
    gradient: "from-stone-200 to-stone-500"
  },
  {
    name: "Bamboo Shoot Curry",
    desc: "Fresh bamboo shoots cooked with meat or vegetables. An earthy staple across tribes.",
    ingredients: "Fresh bamboo shoots, meat, indigenous spices",
    type: "Both",
    gradient: "from-green-100 to-emerald-300"
  },
  {
    name: "Zan",
    desc: "Thick millet or maize porridge, a daily staple usually eaten with meat curries or boiled greens.",
    ingredients: "Millet or maize flour, water, salt",
    type: "Veg",
    gradient: "from-amber-100 to-yellow-400"
  }
];

export default function Cuisine() {
  return (
    <MobileShell>
      <Header title="Local Cuisine" />
      <div className="p-4 grid grid-cols-2 gap-4">
        {foodItems.map((food, i) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            key={food.name}
            className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col shadow-sm"
          >
            <div className={`h-24 w-full bg-gradient-to-br ${food.gradient} relative flex items-center justify-center`}>
              <span className="text-4xl">🍜</span>
              <div className="absolute top-2 right-2 bg-background/80 backdrop-blur text-[10px] font-bold px-2 py-1 rounded">
                {food.type === 'Veg' ? '🟢 Veg' : food.type === 'Non-Veg' ? '🔴 Non-Veg' : '🟡 Both'}
              </div>
            </div>
            <div className="p-3 flex-1 flex flex-col">
              <h3 className="font-bold font-serif mb-1">{food.name}</h3>
              <p className="text-[11px] text-muted-foreground leading-snug flex-1">{food.desc}</p>
              <div className="mt-3 pt-3 border-t border-border/50">
                <p className="text-[10px] font-medium text-foreground/70"><span className="text-primary font-bold">In:</span> {food.ingredients}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </MobileShell>
  );
}
