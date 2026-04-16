
"use client";

import { motion } from "framer-motion";
import { MarketMood } from "@/lib/news";

interface MoodMeterProps {
    mood: MarketMood;
    emoji: string;
    score: number;
}

export default function MoodMeter({ mood, emoji, score }: MoodMeterProps) {
    const getColor = () => {
        if (mood.includes("Greed")) return "text-green-400 drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]";
        if (mood.includes("Fear")) return "text-red-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.5)]";
        return "text-yellow-400";
    };

    const getBgGradient = () => {
        if (mood.includes("Greed")) return "from-green-500/20 to-emerald-500/5 border-green-500/30";
        if (mood.includes("Fear")) return "from-red-500/20 to-orange-500/5 border-red-500/30";
        return "from-yellow-500/20 to-orange-500/5 border-yellow-500/30";
    };

    const getGlowColor = () => {
        if (mood.includes("Greed")) return "bg-green-500";
        if (mood.includes("Fear")) return "bg-red-500";
        return "bg-yellow-500";
    };

    // Map score (-20 to +20) to percentage (0% to 100%), clamped
    const needlePercent = Math.min(Math.max(((score + 20) / 40) * 100, 4), 96);

    return (
        <div className={`relative overflow-hidden rounded-3xl bg-gradient-to-br ${getBgGradient()} p-6 border backdrop-blur-sm`}>
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-1">
                        Market Mood-O-Meter
                    </h3>
                    <h2 className={`text-3xl font-black italic ${getColor()}`}>
                        {mood}
                    </h2>
                    <p className="text-xs text-gray-500 mt-2 font-mono">
                        Sentiment Score: {score > 0 ? "+" : ""}{score}
                    </p>
                </div>

                <div className="relative">
                    {/* Pulsing Glow Background */}
                    <motion.div
                        className={`absolute inset-0 rounded-full blur-[40px] opacity-40 ${getGlowColor()}`}
                        animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    />

                    {/* The Emoji */}
                    <motion.div
                        className="text-7xl relative z-10 will-change-transform"
                        animate={{
                            y: [0, -8, 0],
                            rotate: [0, 4, -4, 0],
                            scale: [1, 1.08, 1],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    >
                        {emoji}
                    </motion.div>
                </div>
            </div>

            {/* Gauge Bar with needle indicator */}
            <div className="mt-6">
                <div className="relative h-2 w-full rounded-full overflow-hidden bg-gradient-to-r from-red-500 via-yellow-400 to-green-500">
                    {/* Needle */}
                    <motion.div
                        className="absolute top-0 h-full w-1 bg-white rounded-full shadow-[0_0_6px_rgba(255,255,255,0.8)]"
                        initial={{ left: "50%" }}
                        animate={{ left: `${needlePercent}%` }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transform: "translateX(-50%)" }}
                    />
                </div>
                <div className="mt-1.5 h-px w-full flex justify-between px-1">
                    <span className="text-[9px] text-red-400 font-bold uppercase tracking-widest">Fear</span>
                    <span className="text-[9px] text-gray-500 font-bold uppercase tracking-widest">Neutral</span>
                    <span className="text-[9px] text-green-400 font-bold uppercase tracking-widest">Greed</span>
                </div>
            </div>
        </div>
    );
}
