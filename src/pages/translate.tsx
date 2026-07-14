import { useState } from "react";
import MobileShell from "@/components/layout/MobileShell";
import Header from "@/components/ui/Header";
import { Volume2 } from "lucide-react";

const languages = ["Hindi", "Nyishi", "Adi", "Apatani"];

const phrases = [
  { eng: "Hello", trans: { Hindi: "Namaste", Nyishi: "Ato-alo", Adi: "Talom", Apatani: "Millo" } },
  { eng: "Thank you", trans: { Hindi: "Dhanyavad", Nyishi: "Pagya", Adi: "Mijing", Apatani: "Pari" } },
  { eng: "How are you?", trans: { Hindi: "Aap kaise hain?", Nyishi: "Ngo anching?", Adi: "Nokam agom?", Apatani: "No miya yanda?" } },
  { eng: "Welcome", trans: { Hindi: "Swagat hai", Nyishi: "Lok", Adi: "Ayo", Apatani: "Ayi" } },
  { eng: "Yes", trans: { Hindi: "Haan", Nyishi: "Hi", Adi: "A", Apatani: "E" } },
  { eng: "No", trans: { Hindi: "Nahi", Nyishi: "Ma", Adi: "Maa", Apatani: "Maa" } },
  { eng: "Food", trans: { Hindi: "Khana", Nyishi: "Achin", Adi: "Apin", Apatani: "Apin" } },
  { eng: "Water", trans: { Hindi: "Paani", Nyishi: "Issi", Adi: "Isi", Apatani: "Sii" } },
  { eng: "Beautiful", trans: { Hindi: "Sundar", Nyishi: "Kaam", Adi: "Kaang", Apatani: "Kaapa" } }
];

export default function Translator() {
  const [target, setTarget] = useState("Nyishi");
  const [speaking, setSpeaking] = useState<number | null>(null);

  const speak = (text: string, index: number) => {
    setSpeaking(index);
    // Visual feedback only for demo
    setTimeout(() => setSpeaking(null), 1000);
  };

  return (
    <MobileShell>
      <Header title="Phrase Book" />
      
      <div className="p-4 flex flex-col h-[calc(100vh-140px)]">
        
        {/* Language Selector */}
        <div className="bg-card border border-border p-4 rounded-2xl mb-6 shadow-sm flex items-center justify-between">
          <div className="flex-1 text-center">
            <p className="text-xs text-muted-foreground font-bold uppercase mb-1">Source</p>
            <p className="font-serif font-bold">English</p>
          </div>
          <div className="w-8 flex justify-center text-muted-foreground">→</div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground font-bold uppercase mb-1 text-center">Target</p>
            <select 
              className="w-full bg-muted border-none rounded-lg p-2 text-center font-serif font-bold focus:ring-0 cursor-pointer appearance-none"
              value={target}
              onChange={(e) => setTarget(e.target.value)}
            >
              {languages.map(lang => (
                <option key={lang} value={lang}>{lang}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Phrases List */}
        <div className="flex-1 overflow-y-auto space-y-3 hide-scrollbar pb-8">
          {phrases.map((phrase, i) => (
            <div key={phrase.eng} className="bg-card border border-border rounded-xl p-4 flex items-center justify-between shadow-sm">
              <div>
                <p className="text-xs text-muted-foreground mb-1">{phrase.eng}</p>
                <p className="font-bold text-lg font-serif text-primary">{(phrase.trans as any)[target]}</p>
              </div>
              <button 
                onClick={() => speak((phrase.trans as any)[target], i)}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                  speaking === i ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
                }`}
              >
                <Volume2 className={`w-5 h-5 ${speaking === i ? 'animate-pulse' : ''}`} />
              </button>
            </div>
          ))}
        </div>

      </div>
    </MobileShell>
  );
}
