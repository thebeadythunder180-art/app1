
import React, { useState, useEffect, useMemo } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Calendar, 
  User, 
  BarChart3, 
  Info, 
  Plus, 
  Minus,
  X,
  Droplets,
  Moon,
  MessageSquare,
  TrendingDown,
  TrendingUp,
  Clock,
  Utensils,
  Dumbbell,
  Heart,
  AlertCircle,
  Target
} from 'lucide-react';
import { EXERCISE_DB, HABITS_DB, WEEKLY_SCHEDULE } from './constants';
import { Exercise, HabitInfo, DailyLog, UserProfile } from './types';

// --- Sub-components ---

const Modal: React.FC<{ isOpen: boolean; onClose: () => void; children: React.ReactNode; title: string }> = ({ isOpen, onClose, children, title }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 p-0 sm:p-4">
      <div className="bg-white w-full max-w-4xl rounded-t-2xl sm:rounded-2xl max-h-[90vh] overflow-y-auto shadow-xl animate-in slide-in-from-bottom duration-300">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center z-10">
          <h2 className="text-xl font-bold text-slate-800">{title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-500" />
          </button>
        </div>
        <div className="p-0">
          {children}
        </div>
      </div>
    </div>
  );
};

const TaskCard: React.FC<{ 
  title: string; 
  subtitle: string; 
  duration: string;
  completed: boolean; 
  onToggle: () => void; 
  onInfo: () => void;
  isHistorical?: boolean;
  timeLabel?: string;
}> = ({ title, subtitle, duration, completed, onToggle, onInfo, isHistorical, timeLabel }) => {
  // Logic to strictly hide time/duration for habits
  const isHabit = subtitle.toLowerCase().includes('habit');
  const hasDuration = duration && duration.trim().length > 0;
  const showTime = !isHabit && (!!timeLabel || hasDuration);

  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border transition-all ${
      completed 
        ? 'bg-green-50 border-green-200' 
        : isHistorical 
          ? 'bg-slate-50 border-slate-200 opacity-60' 
          : 'bg-white border-slate-200 shadow-sm'
    }`}>
      <button onClick={isHistorical ? undefined : onToggle} className={`flex-shrink-0 transition-transform ${!isHistorical && 'active:scale-90'}`}>
        {completed ? <CheckCircle2 className="text-green-500 w-7 h-7" /> : <Circle className={`${isHistorical ? 'text-slate-300' : 'text-slate-300'} w-7 h-7`} />}
      </button>
      <div className="flex-grow min-w-0" onClick={isHistorical ? undefined : onToggle}>
        <h3 className={`font-semibold text-sm truncate ${completed ? 'text-green-800 line-through opacity-70' : 'text-slate-800'}`}>{title}</h3>
        <div className="flex items-center gap-2 mt-0.5">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{subtitle}</p>
          {showTime && (
            <div className="flex items-center gap-1 text-[10px] text-slate-400">
              <Clock size={10} /> {timeLabel || duration}
            </div>
          )}
        </div>
      </div>
      <button onClick={onInfo} className="p-2 text-slate-400 hover:text-blue-500 transition-colors">
        <Info size={18} />
      </button>
    </div>
  );
};

// --- Main App Component ---

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'daily' | 'weekly' | 'progress' | 'profile'>('daily');
  const [selectedTask, setSelectedTask] = useState<Exercise | HabitInfo | null>(null);
  const [selectedDayHistory, setSelectedDayHistory] = useState<string | null>(null);

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('lean_profile');
    return saved ? JSON.parse(saved) : {
      name: 'User',
      height: "5'5",
      weight: '60kg',
      age: 18,
      goal: 'Smaller thighs & glutes, better clothing fit',
      waterTarget: 8
    };
  });

  const todayStr = new Date().toISOString().split('T')[0];
  const dayOfWeekIndex = new Date().getDay();
  
  const [logs, setLogs] = useState<Record<string, DailyLog>>(() => {
    const saved = localStorage.getItem('lean_logs');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('lean_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('lean_logs', JSON.stringify(logs));
  }, [logs]);

  const currentLog: DailyLog = logs[todayStr] || {
    date: todayStr,
    timestamp: Date.now(),
    completedTasks: [],
    waterIntake: 0,
    waterTarget: userProfile.waterTarget,
    bedtime: '',
    wakeUpTime: '',
    mealTimes: {},
    weight: 0,
    thighUpper: 0,
    thighMid: 0,
    glutes: 0,
    waist: 0,
    notes: ''
  };

  const updateLog = (newLog: DailyLog) => {
    setLogs(prev => ({ ...prev, [todayStr]: { ...newLog, timestamp: Date.now() } }));
  };

  const toggleTask = (id: string) => {
    const isCompleted = currentLog.completedTasks.includes(id);
    const newCompletedTasks = isCompleted
      ? currentLog.completedTasks.filter(tid => tid !== id)
      : [...currentLog.completedTasks, id];
    updateLog({ ...currentLog, completedTasks: newCompletedTasks });
  };

  const getTasksForDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const dayIndex = date.getDay();
    const adjIndex = dayIndex === 0 ? 6 : dayIndex - 1;
    return WEEKLY_SCHEDULE[adjIndex].tasks;
  };

  const calculateCompletion = (dateStr: string) => {
    const log = logs[dateStr];
    const totalTasks = getTasksForDate(dateStr);
    if (!log) return { completed: 0, total: totalTasks.length, percent: 0 };
    
    const waterCompleted = (log.waterIntake || 0) >= (log.waterTarget || userProfile.waterTarget) ? 1 : 0;
    const completedCount = log.completedTasks.length + waterCompleted;
    const totalCount = totalTasks.length + 1; 

    return { 
      completed: completedCount, 
      total: totalCount, 
      percent: Math.round((completedCount / totalCount) * 100) 
    };
  };

  const sleepDuration = useMemo(() => {
    if (!currentLog.bedtime || !currentLog.wakeUpTime) return null;
    const [bH, bM] = currentLog.bedtime.split(':').map(Number);
    const [wH, wM] = currentLog.wakeUpTime.split(':').map(Number);
    
    let diff = (wH * 60 + wM) - (bH * 60 + bM);
    if (diff <= 0) diff += 24 * 60; 
    
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    return { h, m, totalHours: diff / 60 };
  }, [currentLog.bedtime, currentLog.wakeUpTime]);

  const todaysTasksIds = getTasksForDate(todayStr);
  const sectionA = todaysTasksIds.map(id => EXERCISE_DB[id]).filter(t => t && (t.category === 'cardio' || t.category === 'workout' || t.category === 'stretch'));
  const sectionB = todaysTasksIds.map(id => HABITS_DB[id]).filter(t => t && t.category === 'meal');
  const sectionC = todaysTasksIds.map(id => HABITS_DB[id]).filter(t => t && t.category === 'habit');

  const completionStats = calculateCompletion(todayStr);

  const previousLog = useMemo(() => {
    const entries = (Object.values(logs) as DailyLog[]).sort((a, b) => b.timestamp - a.timestamp);
    return entries.find(l => l.date !== todayStr);
  }, [logs, todayStr]);

  const calculateDelta = (current: number, key: keyof DailyLog) => {
    if (!previousLog || !current || !previousLog[key]) return null;
    const prevVal = previousLog[key] as number;
    const diff = current - prevVal;
    const pct = (diff / prevVal) * 100;
    return { diff, pct };
  };

  const renderDelta = (currentValue: number, key: keyof DailyLog) => {
    const delta = calculateDelta(currentValue, key);
    if (!delta) return null;

    const isIncrease = delta.diff > 0;
    if (delta.diff === 0) return <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Steady</span>;

    return (
      <div className={`flex items-center gap-1 text-[10px] font-black uppercase ${isIncrease ? 'text-amber-500' : 'text-emerald-500'}`}>
        {isIncrease ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {Math.abs(delta.diff).toFixed(1)} ({Math.abs(delta.pct).toFixed(1)}%)
      </div>
    );
  };

  const renderTaskInfo = () => {
    if (!selectedTask) return null;
    if ('instructions' in selectedTask) {
      const ex = selectedTask as Exercise;
      return (
        <div className="p-6 space-y-6 max-w-2xl mx-auto">
          <section>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">The Goal</h4>
            <p className="text-slate-700 text-sm leading-relaxed bg-blue-50 p-4 rounded-xl border border-blue-100 italic">{ex.why}</p>
          </section>
          <section>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Written Instructions</h4>
            <ul className="space-y-4">
              {ex.instructions.map((step, idx) => (
                <li key={idx} className="flex gap-4 text-sm text-slate-700">
                  <span className="flex-shrink-0 w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-bold text-slate-500">{idx + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <section className="bg-emerald-50 p-4 rounded-xl border border-emerald-100">
              <h4 className="text-[10px] font-bold text-emerald-700 uppercase mb-2">Key Cues</h4>
              <ul className="text-xs text-emerald-800 space-y-2">
                {ex.cues.map((c, i) => <li key={i}>• {c}</li>)}
              </ul>
            </section>
            <section className="bg-red-50 p-4 rounded-xl border border-red-100">
              <h4 className="text-[10px] font-bold text-red-700 uppercase mb-2">Common Mistakes</h4>
              <ul className="text-xs text-red-800 space-y-2">
                {ex.mistakes.map((m, i) => <li key={i}>• {m}</li>)}
              </ul>
            </section>
          </div>
        </div>
      );
    } else {
      const habit = selectedTask as HabitInfo;
      return (
        <div className="p-8 space-y-8 max-w-2xl mx-auto">
          <section>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Habit Importance</h4>
            <p className="text-slate-700 leading-relaxed bg-blue-50 p-6 rounded-2xl border border-blue-100 text-lg">{habit.importance}</p>
          </section>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Portion Guidance</h4>
              <p className="text-slate-800 font-semibold">{habit.portionGuide}</p>
            </section>
            <section>
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Static Examples</h4>
              <div className="flex flex-wrap gap-2">
                {habit.examples.map((ex, i) => (<span key={i} className="bg-white px-4 py-2 rounded-xl text-sm font-medium text-slate-700 border border-slate-200 shadow-sm">{ex}</span>))}
              </div>
            </section>
          </div>
          <section className="bg-amber-50 p-4 rounded-xl border border-amber-100">
             <h4 className="text-[10px] font-bold text-amber-700 uppercase mb-1">What to avoid</h4>
             <p className="text-xs text-amber-800">{habit.avoid}</p>
          </section>
        </div>
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto relative shadow-2xl bg-white overflow-hidden pb-24">
      <header className="px-6 pt-10 pb-6 bg-white sticky top-0 z-20">
        <div className="flex justify-between items-center mb-1">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            {activeTab === 'daily' && 'Command Center'}
            {activeTab === 'weekly' && 'The Plan'}
            {activeTab === 'progress' && 'Track Leanness'}
            {activeTab === 'profile' && 'Profile'}
          </h1>
          <div className="bg-slate-100 rounded-full px-3 py-1 text-[10px] font-black text-slate-500 uppercase">
            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </div>
        </div>
      </header>

      <main className="flex-grow px-6 overflow-y-auto">
        {activeTab === 'daily' && (
          <div className="space-y-8 pb-6">
            {/* Dashboard */}
            <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl relative overflow-hidden group">
               <div className="relative z-10">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-sm font-black flex items-center gap-2 uppercase tracking-widest">
                       <Target size={16} className="text-blue-400" /> Daily Progress
                    </h2>
                    <span className="text-2xl font-black">{completionStats.percent}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden mb-6">
                    <div 
                      className="h-full bg-blue-500 transition-all duration-1000 ease-out"
                      style={{ width: `${completionStats.percent}%` }}
                    />
                  </div>
                  <div className="flex gap-4">
                     <div className="flex-1 bg-white/5 rounded-2xl p-3 border border-white/10">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Total Items</p>
                        <p className="text-lg font-black">{completionStats.completed}/{completionStats.total}</p>
                     </div>
                     <div className="flex-1 bg-white/5 rounded-2xl p-3 border border-white/10">
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Hydration</p>
                        <p className="text-lg font-black">{currentLog.waterIntake}/{currentLog.waterTarget || userProfile.waterTarget}</p>
                     </div>
                  </div>
               </div>
            </div>

            {/* Water Tracker Section */}
            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-5">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-black text-blue-900 flex items-center gap-2 uppercase tracking-widest">
                     <Droplets size={16} /> Water Intake
                  </h3>
                  <p className="text-[10px] font-bold text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
                    Goal: {currentLog.waterTarget || userProfile.waterTarget} glasses
                  </p>
               </div>
               <div className="flex items-stretch gap-3">
                  <div className="flex-grow flex items-center justify-between gap-2 bg-white rounded-2xl p-3 border border-blue-100 shadow-sm">
                     <button 
                       onClick={() => updateLog({ ...currentLog, waterIntake: Math.max(0, currentLog.waterIntake - 1) })}
                       className="p-3 bg-blue-50 text-blue-600 rounded-xl active:scale-95 transition-transform"
                     >
                       <Minus size={20} />
                     </button>
                     <div className="flex flex-col items-center justify-center min-w-[60px]">
                        <span className="text-2xl font-black text-blue-900 leading-none">{currentLog.waterIntake}</span>
                        <span className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter mt-1">Glasses</span>
                     </div>
                     <button 
                       onClick={() => updateLog({ ...currentLog, waterIntake: currentLog.waterIntake + 1 })}
                       className="p-3 bg-blue-600 text-white rounded-xl active:scale-95 transition-transform shadow-lg shadow-blue-200"
                     >
                       <Plus size={20} />
                     </button>
                  </div>
                  <div className="w-24 flex-shrink-0 bg-white rounded-2xl border border-blue-100 shadow-sm flex items-center justify-center p-2">
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <svg viewBox="0 0 64 64" className="w-16 h-16 transform -rotate-90 block">
                        <circle 
                          cx="32" cy="32" r="28" 
                          stroke="currentColor" 
                          strokeWidth="6" 
                          fill="transparent" 
                          className="text-slate-50" 
                        />
                        <circle 
                          cx="32" cy="32" r="28" 
                          stroke="currentColor" 
                          strokeWidth="6" 
                          fill="transparent" 
                          strokeLinecap="round"
                          className="text-blue-600 transition-all duration-500" 
                          strokeDasharray={176} 
                          strokeDashoffset={176 - (176 * Math.min(1, currentLog.waterIntake / (currentLog.waterTarget || userProfile.waterTarget)))}
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Droplets size={16} className="text-blue-600" />
                      </div>
                    </div>
                  </div>
               </div>
            </div>

            {/* Sleep Section */}
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-5">
               <div className="flex justify-between items-center mb-4">
                  <h3 className="text-sm font-black text-slate-800 flex items-center gap-2 uppercase tracking-widest">
                     <Moon size={16} /> Recovery Sleep
                  </h3>
                  {sleepDuration && (
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${sleepDuration.totalHours >= 8 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {sleepDuration.h}h {sleepDuration.m}m logged
                    </span>
                  )}
               </div>
               <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Bedtime</label>
                     <input 
                       type="time" 
                       value={currentLog.bedtime} 
                       onChange={(e) => updateLog({ ...currentLog, bedtime: e.target.value })}
                       className="w-full bg-white border border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold shadow-sm"
                     />
                  </div>
                  <div className="space-y-1">
                     <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Wake up</label>
                     <input 
                       type="time" 
                       value={currentLog.wakeUpTime} 
                       onChange={(e) => updateLog({ ...currentLog, wakeUpTime: e.target.value })}
                       className="w-full bg-white border border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold shadow-sm"
                     />
                  </div>
               </div>
            </div>

            {/* Section A: Exercises */}
            <div className="space-y-3">
              <h2 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] flex items-center gap-2"><Dumbbell size={12} /> Exercises</h2>
              <div className="space-y-3">
                {sectionA.map(task => (
                  <TaskCard 
                    key={task!.id} 
                    title={task!.name} 
                    subtitle={task!.category} 
                    duration={task!.duration} 
                    completed={currentLog.completedTasks.includes(task!.id)} 
                    onToggle={() => toggleTask(task!.id)} 
                    onInfo={() => setSelectedTask(task!)} 
                  />
                ))}
              </div>
            </div>

            {/* Section B: Meals */}
            <div className="space-y-3">
              <h2 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] flex items-center gap-2"><Utensils size={12} /> Nutrition</h2>
              <div className="space-y-3">
                {sectionB.map(task => (
                  <div key={task!.id} className="space-y-2">
                    <TaskCard 
                      title={task!.name} 
                      subtitle="Nutrition" 
                      duration={task!.duration} 
                      timeLabel={currentLog.mealTimes[task!.id] ? `@ ${currentLog.mealTimes[task!.id]}` : undefined}
                      completed={currentLog.completedTasks.includes(task!.id)} 
                      onToggle={() => toggleTask(task!.id)} 
                      onInfo={() => setSelectedTask(task!)} 
                    />
                    <div className="flex items-center gap-3 px-1">
                      <label className="text-[9px] font-black text-slate-400 uppercase">Set Time:</label>
                      <input 
                        type="time" 
                        value={currentLog.mealTimes[task!.id] || ''} 
                        onChange={(e) => {
                          const newMealTimes = { ...currentLog.mealTimes, [task!.id]: e.target.value };
                          updateLog({ ...currentLog, mealTimes: newMealTimes });
                        }}
                        className="bg-slate-50 border border-slate-100 rounded-lg px-2 py-1 text-[10px] font-bold"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section C: Habits */}
            <div className="space-y-3">
              <h2 className="text-[10px] font-black text-slate-300 uppercase tracking-[0.2em] flex items-center gap-2"><Heart size={12} /> Habits</h2>
              <div className="space-y-3">
                {sectionC.map(task => (
                  <TaskCard 
                    key={task!.id} 
                    title={task!.name} 
                    subtitle="Habit" 
                    duration="" 
                    completed={currentLog.completedTasks.includes(task!.id)} 
                    onToggle={() => toggleTask(task!.id)} 
                    onInfo={() => setSelectedTask(task!)} 
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'weekly' && (
          <div className="space-y-4 pb-6">
            <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest px-1">Weekly Log Review</h2>
            {WEEKLY_SCHEDULE.map((dayData, idx) => {
              const todayDate = new Date();
              const diff = idx - (dayOfWeekIndex === 0 ? 6 : dayOfWeekIndex - 1);
              const dateObj = new Date(todayDate.setDate(todayDate.getDate() + diff));
              const dateStr = dateObj.toISOString().split('T')[0];
              const stats = calculateCompletion(dateStr);
              return (
                <button 
                  key={idx} 
                  onClick={() => setSelectedDayHistory(dateStr)}
                  className="w-full text-left p-5 rounded-3xl border bg-white border-slate-100 transition-all hover:bg-slate-50"
                >
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <h3 className="font-black text-slate-800 tracking-tight">{dayData.day}</h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</p>
                    </div>
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${stats.percent === 100 ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                      {stats.percent}%
                    </span>
                  </div>
                  <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-400 opacity-50" style={{ width: `${stats.percent}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-6 pb-6">
            <div className="bg-white rounded-3xl border border-slate-100 p-6 shadow-sm space-y-6">
               <div className="flex justify-between items-center">
                  <h2 className="text-xs font-black text-slate-400 uppercase tracking-widest">Manual Measurements</h2>
               </div>
              {[
                { label: 'Weight', key: 'weight', unit: 'kg' },
                { label: 'Upper Thigh', key: 'thighUpper', unit: 'cm' },
                { label: 'Mid Thigh', key: 'thighMid', unit: 'cm' },
                { label: 'Glute/Hip', key: 'glutes', unit: 'cm' },
                { label: 'Waist', key: 'waist', unit: 'cm' },
              ].map(item => (
                <div key={item.key}>
                  <div className="flex justify-between items-end mb-1.5">
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-wider">{item.label} ({item.unit})</label>
                    {renderDelta((currentLog as any)[item.key], item.key as keyof DailyLog)}
                  </div>
                  <input 
                    type="number" 
                    value={(currentLog as any)[item.key] || ''} 
                    onChange={(e) => updateLog({ ...currentLog, [item.key]: parseFloat(e.target.value) || 0 })}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3.5 text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder={`0.0 ${item.unit}`}
                  />
                </div>
              ))}
            </div>
            
            <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6">
               <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2"><MessageSquare size={18} /> Daily Reflection</h3>
               <textarea 
                  value={currentLog.notes}
                  onChange={(e) => updateLog({ ...currentLog, notes: e.target.value })}
                  className="w-full h-32 bg-white border border-slate-100 rounded-2xl p-4 text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  placeholder="Notes on energy, clothing fit, or mood..."
               />
            </div>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="space-y-6 pb-6">
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
              <h3 className="font-black text-slate-900 mb-6 tracking-tight text-xl">Hydration Target</h3>
              <div className="space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Glasses Per Day</label>
                <div className="flex items-center gap-4">
                  <input 
                    type="number" 
                    value={userProfile.waterTarget} 
                    onChange={(e) => setUserProfile({ ...userProfile, waterTarget: parseInt(e.target.value) || 8 })}
                    className="flex-grow bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" 
                  />
                  <Droplets className="text-blue-500" />
                </div>
              </div>
            </div>
            <div className="bg-white rounded-3xl border border-slate-100 p-8 shadow-sm">
              <h3 className="font-black text-slate-900 mb-6 tracking-tight text-xl">My Stats</h3>
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div><label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Height</label><input type="text" value={userProfile.height} readOnly className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" /></div>
                  <div><label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Weight</label><input type="text" value={userProfile.weight} readOnly className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm font-bold" /></div>
                </div>
                <div><label className="block text-[10px] font-black text-slate-400 uppercase mb-1">Goal</label><div className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-xs font-bold text-slate-600">{userProfile.goal}</div></div>
              </div>
            </div>
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/90 backdrop-blur-xl border-t border-slate-100 px-6 py-4 flex justify-between items-center z-30">
        <button onClick={() => setActiveTab('daily')} className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'daily' ? 'text-blue-600 scale-105' : 'text-slate-400'}`}><div className={`p-2 rounded-2xl ${activeTab === 'daily' ? 'bg-blue-100 shadow-inner' : ''}`}><CheckCircle2 size={22} /></div><span className="text-[9px] font-black uppercase tracking-widest">Home</span></button>
        <button onClick={() => setActiveTab('weekly')} className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'weekly' ? 'text-blue-600 scale-105' : 'text-slate-400'}`}><div className={`p-2 rounded-2xl ${activeTab === 'weekly' ? 'bg-blue-100 shadow-inner' : ''}`}><Calendar size={22} /></div><span className="text-[9px] font-black uppercase tracking-widest">Plan</span></button>
        <button onClick={() => setActiveTab('progress')} className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'progress' ? 'text-blue-600 scale-105' : 'text-slate-400'}`}><div className={`p-2 rounded-2xl ${activeTab === 'progress' ? 'bg-blue-100 shadow-inner' : ''}`}><BarChart3 size={22} /></div><span className="text-[9px] font-black uppercase tracking-widest">Metrics</span></button>
        <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1.5 transition-all ${activeTab === 'profile' ? 'text-blue-600 scale-105' : 'text-slate-400'}`}><div className={`p-2 rounded-2xl ${activeTab === 'profile' ? 'bg-blue-100 shadow-inner' : ''}`}><User size={22} /></div><span className="text-[9px] font-black uppercase tracking-widest">Profile</span></button>
      </nav>

      <Modal isOpen={!!selectedTask} onClose={() => setSelectedTask(null)} title={selectedTask?.name || ''}>{renderTaskInfo()}</Modal>
      
      <Modal 
        isOpen={!!selectedDayHistory} 
        onClose={() => setSelectedDayHistory(null)} 
        title={selectedDayHistory ? `Log: ${new Date(selectedDayHistory).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}` : ''}
      >
        <div className="p-6 space-y-6">
           {selectedDayHistory && (
             <>
               <div className="bg-slate-50 p-4 rounded-2xl flex justify-between items-center mb-2">
                 <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Manual Summary</p>
                 <span className={`text-sm font-black ${calculateCompletion(selectedDayHistory).percent === 100 ? 'text-green-500' : 'text-blue-600'}`}>
                   {calculateCompletion(selectedDayHistory).percent}% Ticked
                 </span>
               </div>
               <div className="space-y-4">
                 {getTasksForDate(selectedDayHistory).map(tid => {
                   const task = EXERCISE_DB[tid] || HABITS_DB[tid];
                   if (!task) return null;
                   const isCompleted = logs[selectedDayHistory]?.completedTasks.includes(tid);
                   const isHabit = 'category' in task && task.category === 'habit';
                   return <TaskCard 
                    key={tid} 
                    title={task.name} 
                    subtitle={'category' in task ? task.category : 'Habit'} 
                    duration={isHabit ? "" : task.duration} 
                    completed={!!isCompleted} 
                    onToggle={() => {}} 
                    onInfo={() => setSelectedTask(task)} 
                    isHistorical={true} 
                   />;
                 })}
               </div>
             </>
           )}
        </div>
      </Modal>
    </div>
  );
};

export default App;
