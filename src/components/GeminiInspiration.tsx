import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Loader2, Wand2 } from "lucide-react";
import Markdown from "react-markdown";

interface GeminiInspirationProps {
  projectTitle: string;
}

export default function GeminiInspiration({ projectTitle }: GeminiInspirationProps) {
  const [inspiration, setInspiration] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const getInspiration = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Provide 5 creative and unique interior design "visual representation ideas" for a project titled "${projectTitle}". Focus on diagrams, specific spatial hacks, and innovative material pairings. Keep it professional and inspiring. Format as Markdown.`,
      });
      setInspiration(response.text || "No inspiration found.");
    } catch (error) {
      console.error(error);
      setInspiration("Failed to get design inspiration. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent/10 rounded-2xl flex items-center justify-center text-accent">
            <Sparkles size={20} />
          </div>
          <div>
            <h3 className="text-sm font-black uppercase tracking-widest">AI Curator</h3>
            <p className="text-[9px] font-mono opacity-40 uppercase">Generative Insights</p>
          </div>
        </div>
        <button
          onClick={getInspiration}
          disabled={loading}
          className="flex items-center gap-2 px-6 py-2 bg-text text-white rounded-full hover:bg-neutral-800 transition-all disabled:opacity-50 text-[10px] font-bold uppercase tracking-widest"
        >
          {loading ? <Loader2 className="animate-spin" size={12} /> : <Wand2 size={12} />}
          {inspiration ? "Refresh" : "Synthesize"}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide pr-2">
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-48 flex flex-col items-center justify-center text-gray-400 gap-4"
            >
              <Loader2 className="animate-spin" size={24} />
              <p className="text-[10px] font-bold uppercase tracking-[0.2em]">Curating perspectives...</p>
            </motion.div>
          ) : inspiration ? (
            <motion.div
              key="content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="prose prose-neutral prose-xs max-w-none prose-headings:font-display prose-headings:font-black prose-headings:uppercase prose-headings:tracking-widest prose-headings:text-xs prose-p:text-gray-500 prose-li:text-gray-500"
            >
              <Markdown>{inspiration}</Markdown>
            </motion.div>
          ) : (
            <div className="h-48 flex flex-col items-center justify-center border border-dashed border-border rounded-3xl">
              <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">Ready for analysis</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
