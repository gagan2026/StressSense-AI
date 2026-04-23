import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Code2, 
  BarChart3, 
  BrainCircuit, 
  Upload, 
  Github,
  Info,
  TrendingUp,
  Users,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { cn } from './lib/utils';
import { StressPredictor } from './components/StressPredictor';
import { PythonScriptViewer } from './components/PythonScriptViewer';
import { SampleDataViewer } from './components/SampleDataViewer';
import { StressReliefAdvisor } from './components/StressReliefAdvisor';
import { FileSpreadsheet, Sparkles } from 'lucide-react';

const MOCK_DATA = [
  { time: '08:00', stress: 20, hr: 70 },
  { time: '10:00', stress: 45, hr: 85 },
  { time: '12:00', stress: 65, hr: 95 },
  { time: '14:00', stress: 40, hr: 80 },
  { time: '16:00', stress: 85, hr: 110 },
  { time: '18:00', stress: 55, hr: 90 },
  { time: '20:00', stress: 30, hr: 75 },
];

const PIE_DATA = [
  { name: 'Low', value: 45, color: '#10b981' },
  { name: 'Medium', value: 35, color: '#f59e0b' },
  { name: 'High', value: 20, color: '#f43f5e' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'script' | 'data' | 'relief'>('dashboard');

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-lg shadow-indigo-200">
              <BrainCircuit size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">StressSense AI (Multi-Model)</h1>
              <p className="text-[10px] uppercase tracking-widest font-bold text-slate-400">Physiological + Emotional Intelligence</p>
            </div>
          </div>
          
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'dashboard' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              <LayoutDashboard size={16} />
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('script')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'script' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Code2 size={16} />
              Python Script
            </button>
            <button
              onClick={() => setActiveTab('data')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'data' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              <FileSpreadsheet size={16} />
              Sample Data
            </button>
            <button
              onClick={() => setActiveTab('relief')}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
                activeTab === 'relief' ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
            >
              <Sparkles size={16} />
              Relief Activities
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Avg Stress Level', value: '42%', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                  { label: 'Total Students', value: '1,284', icon: Users, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                  { label: 'Active Monitors', value: '842', icon: Activity, color: 'text-rose-600', bg: 'bg-rose-50' },
                  { label: 'Model Accuracy', value: '94.8%', icon: BarChart3, color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                    <div className={cn("p-3 rounded-xl", stat.bg, stat.color)}>
                      <stat.icon size={24} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                      <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Chart */}
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-lg font-semibold text-slate-800">Stress Trend Analysis</h2>
                    <select className="bg-slate-50 border-none text-xs font-medium rounded-lg px-3 py-2 text-slate-600 outline-none ring-1 ring-slate-200">
                      <option>Last 24 Hours</option>
                      <option>Last 7 Days</option>
                    </select>
                  </div>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={MOCK_DATA}>
                        <defs>
                          <linearGradient id="colorStress" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis 
                          dataKey="time" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#94a3b8', fontSize: 12 }}
                          dy={10}
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fill: '#94a3b8', fontSize: 12 }}
                        />
                        <Tooltip 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="stress" 
                          stroke="#6366f1" 
                          strokeWidth={3}
                          fillOpacity={1} 
                          fill="url(#colorStress)" 
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Distribution Chart */}
                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                  <h2 className="text-lg font-semibold text-slate-800 mb-6">Stress Distribution</h2>
                  <div className="h-[240px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={PIE_DATA}
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {PIE_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-3 mt-4">
                    {PIE_DATA.map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className="text-slate-600">{item.name}</span>
                        </div>
                        <span className="font-bold text-slate-900">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Predictor Section */}
              <StressPredictor />

              {/* Info Section */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-slate-900 text-white p-8 rounded-3xl relative overflow-hidden group">
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4">Model Architecture</h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      Our system utilizes a tuned Random Forest Classifier trained on physiological markers. 
                      By calculating the <strong>Stress Index</strong>, we effectively separate physical 
                      exertion from psychological stress triggers.
                    </p>
                    <button 
                      onClick={() => setActiveTab('script')}
                      className="inline-flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-xl font-bold text-sm hover:bg-indigo-50 transition-colors"
                    >
                      View Training Code
                      <Code2 size={18} />
                    </button>
                  </div>
                  <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl group-hover:bg-indigo-500/30 transition-all duration-700" />
                </div>

                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-2 bg-emerald-50 rounded-lg text-emerald-600">
                      <Info size={20} />
                    </div>
                    <h3 className="text-lg font-bold text-slate-800">Dataset Requirements</h3>
                  </div>
                  <ul className="space-y-4">
                    {[
                      { label: 'train.csv', desc: 'Labeled dataset with heart_rate, accelerometer, and stress_level.' },
                      { label: 'test.csv', desc: 'Unlabeled or validation data for performance benchmarking.' },
                      { label: 'Features', desc: 'Requires heart_rate (BPM) and accelerometer (g-force) values.' },
                    ].map((item, i) => (
                      <li key={i} className="flex gap-4">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                        <div>
                          <p className="text-sm font-bold text-slate-900">{item.label}</p>
                          <p className="text-xs text-slate-500">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ) : activeTab === 'script' ? (
            <motion.div
              key="script"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Python Training Script</h2>
                  <p className="text-slate-500 text-sm mt-1">Copy this code into Google Colab to train your own model.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className="text-indigo-600 hover:text-indigo-700 text-sm font-bold flex items-center gap-2"
                >
                  Back to Dashboard
                  <LayoutDashboard size={16} />
                </button>
              </div>
              <PythonScriptViewer />
            </motion.div>
          ) : activeTab === 'data' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Sample Dataset</h2>
                  <p className="text-slate-500 text-sm mt-1">Download or copy the CSV files required for the Python script.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className="text-indigo-600 hover:text-indigo-700 text-sm font-bold flex items-center gap-2"
                >
                  Back to Dashboard
                  <LayoutDashboard size={16} />
                </button>
              </div>
              <SampleDataViewer />
            </motion.div>
          ) : (
            <motion.div
              key="relief"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">Stress Relief Advisor</h2>
                  <p className="text-slate-500 text-sm mt-1">Recommended activities based on categorized stress patterns.</p>
                </div>
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className="text-indigo-600 hover:text-indigo-700 text-sm font-bold flex items-center gap-2"
                >
                  Back to Dashboard
                  <LayoutDashboard size={16} />
                </button>
              </div>
              <StressReliefAdvisor />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-200 mt-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-slate-400">
            <BrainCircuit size={20} />
            <span className="text-sm font-medium">© 2026 StressSense AI Research Lab</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">
              <Github size={20} />
            </a>
            <a href="#" className="text-sm font-bold text-indigo-600 hover:text-indigo-700">Documentation</a>
            <a href="#" className="text-sm font-bold text-indigo-600 hover:text-indigo-700">API Reference</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
