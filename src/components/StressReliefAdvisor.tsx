import React from 'react';
import { 
  Wind, 
  Moon, 
  Coffee, 
  Dumbbell, 
  Music, 
  BookOpen, 
  Heart, 
  Smile, 
  Users,
  Brain,
  Sparkles,
  Zap
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface Activity {
  title: string;
  description: string;
  icon: React.ReactNode;
  duration: string;
}

const ACTIVITIES: Record<'Low' | 'Medium' | 'High', Activity[]> = {
  Low: [
    { title: 'Gentle Reading', description: 'Immerse yourself in a fictional world or a light non-fiction book.', icon: <BookOpen className="w-5 h-5" />, duration: '20-30 min' },
    { title: 'Social Connection', description: 'Send a positive message to a friend or share a quick laugh.', icon: <Users className="w-5 h-5" />, duration: '10 min' },
    { title: 'Gratitude Journaling', description: 'Write down three things you are grateful for today.', icon: <Heart className="w-5 h-5" />, duration: '5 min' },
    { title: 'Light Stretching', description: 'Help maintain your relaxed state with simple, flowing movements.', icon: <Sparkles className="w-5 h-5" />, duration: '10 min' },
  ],
  Medium: [
    { title: 'Brisk Walking', description: 'A 15-minute walk outdoors can significantly clear mental fog.', icon: <Dumbbell className="w-5 h-5" />, duration: '15-20 min' },
    { title: 'Box Breathing', description: 'Inhale, hold, exhale, hold—each for 4 seconds to reset your nervous system.', icon: <Wind className="w-5 h-5" />, duration: '5 min' },
    { title: 'Music Therapy', description: 'Listen to an upbeat or calming playlist to shift your mood frequency.', icon: <Music className="w-5 h-5" />, duration: '15 min' },
    { title: 'Digital Detox', description: 'Step away from all screens to reduce cognitive load.', icon: <Zap className="w-5 h-5" />, duration: '30 min' },
  ],
  High: [
    { title: 'Deep Meditation', description: 'Follow a guided session to observe thoughts without judgment.', icon: <Brain className="w-5 h-5" />, duration: '15-20 min' },
    { title: 'Progressive Relaxation', description: 'Tense and then release each muscle group from toes to head.', icon: <Smile className="w-5 h-5" />, duration: '15 min' },
    { title: 'Power Nap', description: 'A short physiological reset to lower cortisol levels effectively.', icon: <Moon className="w-5 h-5" />, duration: '20 min' },
    { title: 'Grounding (5-4-3-2-1)', description: 'Identify 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste.', icon: <Coffee className="w-5 h-5" />, duration: '10 min' },
  ],
};

export const StressReliefAdvisor: React.FC = () => {
  return (
    <div id="stress-relief-advisor" className="space-y-12 pb-12">
      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
            <Smile size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Low Stress Maintenance</h2>
            <p className="text-slate-500 text-sm">Keep your momentum and stay centered with these activities.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACTIVITIES.Low.map((activity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {activity.icon}
              </div>
              <h4 className="font-bold text-slate-900 mb-2">{activity.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{activity.description}</p>
              <span className="inline-block px-2 py-1 bg-slate-50 text-[10px] font-bold text-slate-400 rounded-md uppercase tracking-wider">
                {activity.duration}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-amber-50 rounded-lg text-amber-600">
            <Zap size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Moderate Relief Strategies</h2>
            <p className="text-slate-500 text-sm">Active interventions to prevent stress from escalating.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACTIVITIES.Medium.map((activity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {activity.icon}
              </div>
              <h4 className="font-bold text-slate-900 mb-2">{activity.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{activity.description}</p>
              <span className="inline-block px-2 py-1 bg-slate-50 text-[10px] font-bold text-slate-400 rounded-md uppercase tracking-wider">
                {activity.duration}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-rose-50 rounded-lg text-rose-600">
            <Brain size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">High Stress Recovery</h2>
            <p className="text-slate-500 text-sm">Vital de-escalation techniques for immediate physiological calm.</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACTIVITIES.High.map((activity, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group"
            >
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                {activity.icon}
              </div>
              <h4 className="font-bold text-slate-900 mb-2">{activity.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{activity.description}</p>
              <span className="inline-block px-2 py-1 bg-slate-50 text-[10px] font-bold text-slate-400 rounded-md uppercase tracking-wider">
                {activity.duration}
              </span>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};
