/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';

const getBrowserLanguage = (): Lang => {
  if (typeof window === 'undefined' || !navigator) return 'en';
  const userLang = navigator.language.toLowerCase();
  if (userLang.startsWith('ru') || userLang.startsWith('be') || userLang.startsWith('uk')) return 'ru';
  if (userLang.startsWith('pl')) return 'pl';
  return 'en';
};
import { motion, AnimatePresence } from 'motion/react';
import { content, type Lang } from './data';
import { FinancialChart, DemographicChart } from './components/Charts';
import {
  Coffee,
  Wrench,
  Users,
  Palette,
  CloudRain,
  Paintbrush,
  Sunrise,
  Sun,
  Sunset,
  Moon,
  Star,
  Leaf,
  Settings,
  Truck,
  Cake,
  Package,
  Key,
  Globe,
  TrendingDown,
  ChevronDown
} from 'lucide-react';

// Maps string keys to Lucide icons
const IconMap: Record<string, React.ElementType> = {
  palette: Palette,
  star: Star,
  plant: Leaf,
  settings: Settings,
  users: Users,
  truck: Truck,
  cake: Cake,
  coffee: Coffee,
  box: Package,
  ruins: Paintbrush,
  chain: Coffee,
  equipment: Wrench,
  npc: Users,
  brand: Palette,
  world: CloudRain,
};

export default function App() {
  const [lang, setLang] = useState<Lang>(getBrowserLanguage);
  const d = content[lang];

  return (
    <div className="min-h-screen bg-[#f8f7f4] text-[#2d2926] font-sans selection:bg-[#d4a373]/30">
      {/* Navigation Layer */}
      <nav className="fixed top-0 w-full p-4 md:px-8 md:py-6 z-50 flex justify-between items-center bg-white/40 backdrop-blur-md border-b border-white/60">
        <div className="flex items-center gap-3 text-[#4b3832] font-bold tracking-tight uppercase text-lg md:text-xl">
          <div className="w-10 h-10 bg-[#4b3832] rounded-xl flex items-center justify-center">
             <Key className="w-6 h-6 text-white" />
          </div>
          <span>Coffee Legacy</span>
        </div>
        
        <div className="flex bg-black/5 p-1 rounded-lg">
          <button 
            onClick={() => setLang('ru')}
            className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition-all ${lang === 'ru' ? 'bg-white text-[#2d2926]' : 'text-[#2d2926]/50 hover:text-[#2d2926] hover:bg-white/50'}`}
          >
            RU
          </button>
          <button 
            onClick={() => setLang('en')}
            className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition-all ${lang === 'en' ? 'bg-white text-[#2d2926]' : 'text-[#2d2926]/50 hover:text-[#2d2926] hover:bg-white/50'}`}
          >
            EN
          </button>
          <button 
            onClick={() => setLang('pl')}
            className={`px-3 py-1.5 text-xs font-semibold rounded shadow-sm transition-all ${lang === 'pl' ? 'bg-white text-[#2d2926]' : 'text-[#2d2926]/50 hover:text-[#2d2926] hover:bg-white/50'}`}
          >
            PL
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-24 space-y-32">
        
        {/* HERO SECTION */}
        <section className="min-h-[70vh] flex flex-col justify-center gap-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="uppercase text-xs font-bold tracking-[0.3em] text-[#d4a373] mb-4 flex items-center gap-3">
              <span className="w-8 h-px bg-[#d4a373]"></span>
              {d.hero.subtitle}
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#4b3832] tracking-tight mb-8">
              {d.hero.title}
            </h1>
            <p className="text-xl md:text-2xl font-medium text-[#2d2926]/70 max-w-3xl leading-relaxed">
              {d.hero.logline}
            </p>
            <blockquote className="mt-12 pl-6 border-l-4 border-[#d4a373] italic text-[#4b3832]/80 font-medium text-xl">
              {d.hero.quote}
            </blockquote>
          </motion.div>
          
          <div className="absolute bottom-10 left-0 animate-bounce">
            <ChevronDown className="w-6 h-6 text-[#d4a373]" />
          </div>
        </section>

        {/* EXECUTIVE SUMMARY */}
        <section className="grid md:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-sm font-bold tracking-widest text-[#4b3832]/60 mb-6 uppercase">
              {d.summary.title}
            </h2>
            <p className="text-[#2d2926] leading-relaxed text-lg font-medium">
              {d.summary.text}
            </p>
          </div>
          <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-8 shadow-sm">
            <ul className="space-y-4">
              {d.summary.table.map((row, i) => (
                <li key={i} className="flex justify-between border-b border-black/5 pb-3 pt-1 last:border-0 last:pb-0">
                  <span className="text-[#2d2926]/60 text-sm font-medium">{row.label}</span>
                  <span className="text-[#4b3832] font-bold text-right text-sm">{row.value}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* NARRATIVE HOOK */}
        <section className="max-w-3xl bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-8 shadow-sm">
          <h2 className="text-sm font-bold tracking-widest text-[#4b3832]/60 mb-6 uppercase">
            {d.narrative.title}
          </h2>
          <div className="space-y-6 text-xl leading-relaxed text-[#2d2926] font-medium">
            {d.narrative.text.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        {/* KEY FEATURES */}
        <section>
          <h2 className="text-sm font-bold tracking-widest text-[#4b3832]/60 mb-10 uppercase">
            {d.features.title}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {d.features.items.map((feat, i) => {
              const Icon = IconMap[feat.id] || Coffee;
              return (
                <div key={i} className="p-6 bg-white/70 backdrop-blur-xl border border-white rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-white border border-white/80 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                    <Icon className="w-6 h-6 text-[#4b3832]" />
                  </div>
                  <h3 className="font-bold text-[#4b3832] mb-3 text-lg">{feat.title}</h3>
                  <p className="text-[#2d2926]/70 text-sm leading-relaxed font-medium">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* GAMEPLAY LOOP */}
        <section>
          <h2 className="text-sm font-bold tracking-widest text-[#4b3832]/60 mb-10 uppercase">
            {d.loop.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-[#2d2926]">
            {d.loop.sections.map((section, i) => {
              const icons = [Sunrise, Sun, Sunset, Moon];
              const TimeIcon = icons[i];
              return (
                <div key={i} className="flex-1 bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-6 relative overflow-hidden group shadow-sm">
                  <TimeIcon className="absolute -right-4 -bottom-4 w-32 h-32 text-black/5 group-hover:scale-110 transition-transform duration-500" />
                  <div className="relative z-10">
                    <div className="text-xs font-bold tracking-widest text-[#4b3832]/60 mb-4 uppercase">
                      {section.time}
                    </div>
                    <ul className="space-y-3">
                      {section.tasks.map((task, j) => (
                        <li key={j} className="text-sm font-semibold text-[#4b3832] flex items-start gap-2">
                          <span className="text-[#d4a373] mt-0.5">●</span>
                          {task}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* MENU */}
        <section className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-8 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-black/5 pb-4 mb-8 gap-4">
            <h2 className="text-sm font-bold tracking-widest text-[#4b3832]/60 uppercase">
              {d.menu.title}
            </h2>
            <span className="text-xs font-bold text-[#4b3832]/50 tracking-wide uppercase">{d.menu.coffeeInfo}</span>
          </div>
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            <div>
              <h3 className="text-xl font-bold mb-6 text-[#4b3832] flex items-center gap-3">
                <div className="w-10 h-10 bg-white border border-white/80 shadow-sm rounded-xl flex items-center justify-center">
                  <Coffee className="w-5 h-5 text-[#4b3832]" />
                </div>
                {lang === 'ru' ? 'Меню Напитков' : lang === 'pl' ? 'Menu Napojów' : 'Coffee Menu'}
              </h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-4 text-sm text-[#2d2926] font-medium">
                {d.menu.coffee.map((c, i) => <span key={i}>{c}</span>)}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-6 text-[#4b3832] flex items-center gap-3">
                <div className="w-10 h-10 bg-white border border-white/80 shadow-sm rounded-xl flex items-center justify-center">
                  <Cake className="w-5 h-5 text-[#4b3832]" />
                </div>
                {lang === 'ru' ? 'Десерты' : lang === 'pl' ? 'Desery' : 'Desserts'}
              </h3>
              <div className="grid grid-cols-2 gap-y-4 gap-x-4 text-sm text-[#2d2926] font-medium">
                {d.menu.desserts.map((c, i) => <span key={i}>{c}</span>)}
              </div>
            </div>
          </div>
          <div className="mt-10 p-4 bg-white border border-white rounded-2xl text-sm text-[#4b3832] font-semibold flex items-center gap-4 shadow-sm">
            <Package className="w-6 h-6 flex-shrink-0 text-[#d4a373]" />
            <p>{d.menu.retail}</p>
          </div>
        </section>

        {/* ECONOMY & PROGRESSION CONTAINER */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* ECONOMY */}
          <section>
            <h2 className="text-sm font-bold tracking-widest text-[#4b3832]/60 mb-8 uppercase">
              {d.economy.title}
            </h2>
            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="p-6 bg-white/70 backdrop-blur-xl border border-white rounded-3xl shadow-sm">
                  <div className="text-xs font-bold tracking-widest text-[#4b3832]/60 mb-4 uppercase">
                    {d.economy.expenses.title}
                  </div>
                  <ul className="text-sm font-bold text-[#2d2926] space-y-2">
                    {d.economy.expenses.items.map((it, i) => <li key={i}>{it}</li>)}
                  </ul>
                </div>
                <div className="p-6 bg-white/70 backdrop-blur-xl border border-white rounded-3xl shadow-sm">
                  <div className="text-xs font-bold tracking-widest text-[#4b3832]/60 mb-4 uppercase">
                    {d.economy.revenue.title}
                  </div>
                  <ul className="text-sm font-bold text-[#2d2926] space-y-2">
                    {d.economy.revenue.items.map((it, i) => <li key={i}>{it}</li>)}
                  </ul>
                </div>
              </div>
              <div className="bg-[#4b3832] text-white p-8 rounded-3xl shadow-lg border border-[#4b3832]/50 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-32 h-32 bg-[#d4a373] rounded-full blur-[60px] opacity-20"></div>
                <div className="relative z-10 flex items-center gap-3 font-bold mb-4 text-sm text-[#d4a373] uppercase tracking-wide">
                  <TrendingDown className="w-5 h-5" />
                  {d.economy.tension.title}
                </div>
                <p className="text-sm font-medium leading-relaxed text-white/90">
                  {d.economy.tension.text}
                </p>
              </div>
              <div className="pt-6 bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-6 shadow-sm">
                <FinancialChart lang={lang} />
              </div>
            </div>
          </section>

          {/* PROGRESSION */}
          <section>
            <h2 className="text-sm font-bold tracking-widest text-[#4b3832]/60 mb-8 uppercase">
              {d.progression.title}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
              {d.progression.branches.map((b, i) => {
                const Icon = IconMap[b.icon] || Coffee;
                return (
                  <div key={i} className="flex flex-col items-center justify-center py-6 px-2 bg-white/70 backdrop-blur-xl border border-white rounded-[24px] text-center gap-4 shadow-sm hover:shadow-md transition-shadow cursor-default group">
                    <div className="w-12 h-12 bg-white border border-white/80 rounded-xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-[#4b3832]" />
                    </div>
                    <span className="text-xs font-bold text-[#4b3832]">{b.name}</span>
                  </div>
                );
              })}
            </div>
            
            <div className="bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-8 shadow-sm">
              <div className="text-xs font-bold tracking-widest text-[#4b3832]/60 mb-6 uppercase">
                {lang === 'ru' ? 'Штат' : lang === 'pl' ? 'Personel' : 'Staff'}
              </div>
              <div className="space-y-4">
                {d.progression.staff.map((s, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-center pb-4 pt-1 border-b border-black/5 last:border-0 last:pb-0 gap-1">
                    <span className="font-bold text-[#4b3832]">{s.role}</span>
                    <span className="font-medium text-[#2d2926]/70 text-sm">{s.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* MARKET & AUDIENCE */}
        <section>
          <h2 className="text-sm font-bold tracking-widest text-[#4b3832]/60 mb-10 uppercase">
            {d.market.title}
          </h2>
          <div className="grid lg:grid-cols-3 gap-12 items-center bg-white/70 backdrop-blur-xl border border-white p-8 rounded-3xl shadow-sm">
            <div className="lg:col-span-1 border-b lg:border-b-0 lg:border-r border-black/5 pb-8 lg:pb-0 lg:pr-8">
               <DemographicChart lang={lang} />
            </div>
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
                {d.market.audience.map((a, i) => (
                  <div key={i}>
                    <div className="text-xs font-bold text-[#d4a373] mb-2 uppercase tracking-wide">{a.label}</div>
                    <div className="text-sm font-bold text-[#4b3832]">{a.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Comparisons Table */}
          <div className="mt-8 bg-white/70 backdrop-blur-xl border border-white rounded-3xl p-6 md:p-8 shadow-sm overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap lg:whitespace-normal">
              <thead>
                <tr className="border-b-2 border-black/5">
                  <th className="pb-4 font-bold text-[#4b3832]/60 tracking-wider uppercase">{lang === 'ru' ? 'Игра (Референс)' : lang === 'pl' ? 'Gra (Referencja)' : 'Game (Reference)'}</th>
                  <th className="pb-4 font-bold text-[#4b3832]/60 tracking-wider uppercase">{lang === 'ru' ? 'Что берём' : lang === 'pl' ? 'Co Czerpiemy' : 'What We Take'}</th>
                  <th className="pb-4 font-bold text-[#4b3832]/60 tracking-wider uppercase">{lang === 'ru' ? 'Чем отличаемся' : lang === 'pl' ? 'Czym się różnimy' : 'How We Differ'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {d.market.comparison.map((c, i) => (
                  <tr key={i} className="hover:bg-white/50 transition-colors">
                    <td className="py-5 font-bold text-[#4b3832] pr-6">{c.game}</td>
                    <td className="py-5 text-[#2d2926] font-medium pr-6">{c.take}</td>
                    <td className="py-5 text-[#2d2926]/70 font-medium">{c.diff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* CONTACTS */}
        <section className="bg-[#4b3832] text-white rounded-[32px] p-10 md:p-16 relative overflow-hidden shadow-2xl flex flex-col items-center text-center">
          {/* decorative overlay */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#d4a373] rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#d4a373] rounded-full blur-[100px] opacity-10 translate-y-1/2 -translate-x-1/3 pointer-events-none"></div>
          
          <div className="relative z-10 max-w-2xl w-full">
            <h2 className="text-sm font-bold tracking-widest text-[#d4a373] mb-8 uppercase">
              {lang === 'ru' ? 'Контакты разработчиков' : lang === 'pl' ? 'Kontakty' : 'Developer Contacts'}
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:niiitakirkizh@gmail.com" className="inline-flex items-center justify-center bg-white text-[#4b3832] px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 active:translate-y-0 text-sm">
                niiitakirkizh@gmail.com
              </a>
              <a href="mailto:alexsamus19@gmail.com" className="inline-flex items-center justify-center bg-white text-[#4b3832] px-8 py-4 rounded-2xl font-bold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 active:translate-y-0 text-sm">
                alexsamus19@gmail.com
              </a>
            </div>
          </div>
        </section>

      </main>
      
      {/* Footer */}
      <footer className="pt-8 pb-12 text-center text-xs font-bold tracking-widest uppercase text-[#4b3832]/40">
        © 2026 Coffee Legacy Team. Pitch Deck.
      </footer>
    </div>
  );
}

