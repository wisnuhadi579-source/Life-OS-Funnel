/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Play,
  Compass,
  Search,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  LayoutDashboard,
  Target,
  KanbanSquare,
  CalendarCheck,
  BrainCircuit,
  CalendarCheck2,
  Sparkles,
  WalletCards,
  Settings,
  CheckCircle2,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';
import {
  GUIDE_MODULES,
  GUIDE_CATEGORY_TABS,
  WORKFLOW_STAGES,
  GUIDE_FAQS,
  GuideCategory,
  GuideIconName,
} from '../data/guideData';
import { useTour } from '../contexts/TourContext';

const MODULE_ICON_MAP: Record<GuideIconName, React.FC<{ className?: string }>> = {
  dashboard: LayoutDashboard,
  'north-star': Compass,
  'target-hierarchy': Target,
  execution: KanbanSquare,
  'habit-tracker': CalendarCheck,
  'second-brain': BrainCircuit,
  'monthly-review': CalendarCheck2,
  'ai-prompt': Sparkles,
  financialku: WalletCards,
  settings: Settings,
};

export const GuidePage: React.FC = () => {
  const navigate = useNavigate();
  const {
    startFullTour,
    startPageTour,
    completedTours,
    autoTourEnabled,
    setAutoTourEnabled,
    resetTourProgress,
  } = useTour();

  const [selectedCategory, setSelectedCategory] = useState<GuideCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>('dashboard');
  const [openFaqId, setOpenFaqId] = useState<string | null>(GUIDE_FAQS[0]?.id || null);

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GUIDE_MODULES.filter((mod) => {
      if (selectedCategory !== 'all' && mod.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      const haystacks = [
        mod.title,
        mod.tagline,
        mod.description,
        mod.categoryLabel,
        ...mod.features.map((f) => `${f.name} ${f.detail}`),
        ...mod.usageSteps,
      ];
      return haystacks.some((text) => text.toLowerCase().includes(q));
    });
  }, [selectedCategory, searchQuery]);

  const completedPageCount = useMemo(() => {
    const validRoutes = new Set(GUIDE_MODULES.filter((m) => !m.isExternal).map((m) => m.route));
    return Array.from(validRoutes).filter((route) => completedTours[route]).length;
  }, [completedTours]);

  const totalTourableMenus = useMemo(
    () => GUIDE_MODULES.filter((m) => !m.isExternal).length,
    []
  );

  const hasAnyTourProgress = Object.keys(completedTours).length > 0;

  return (
    <div className="space-y-10 max-w-7xl mx-auto pb-14">
      {/* 1. HERO HEADER & TOUR LAUNCHER */}
      <section
        data-tour="guide-hero"
        className="rounded-2xl bg-gradient-to-br from-[#0C2A4D] via-[#102D50] to-[#081F3D] border border-[#1E4575] p-6 sm:p-8 lg:p-10 shadow-xl shadow-black/30"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-[#22D3EE]">
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Pusat Panduan & Tour Interaktif · Life OS Funnel</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight text-balance">
              Panduan Lengkap Menu & Fitur Life OS Funnel
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Pahami cara setiap modul bekerja sama — mulai dari merumuskan visi di North Star, memecah
              target ke 3 lini bisnis, mengeksekusi prioritas harian, membangun kebiasaan, mengelola
              Second Brain, hingga evaluasi bulanan bersama AI.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={startFullTour}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#0EA5E9] to-[#0284C7] hover:from-[#22D3EE] hover:to-[#0EA5E9] text-white text-xs sm:text-sm font-bold shadow-lg shadow-[#0EA5E9]/25 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <Play className="w-4 h-4 shrink-0" />
              <span>Mulai Tour Lengkap</span>
            </button>

            <button
              type="button"
              onClick={() => startPageTour('/panduan')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#071B35] hover:bg-[#0B2545] text-slate-200 hover:text-white border border-[#1E4575] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE]"
            >
              <Compass className="w-4 h-4 text-[#22D3EE] shrink-0" />
              <span>Tour Halaman Ini</span>
            </button>
          </div>
        </div>

        {/* Clean Tour Preferences & Progress Bar */}
        <div className="mt-8 pt-6 border-t border-[#1E4575]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="font-mono tabular-nums text-slate-200">
              Progres Tour Menu: {completedPageCount} / {totalTourableMenus} selesai
            </span>
            <span className="text-slate-600 hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-400">
              Tombol <strong className="text-slate-200 font-semibold">Tour Menu</strong> juga tersedia di bilah atas setiap halaman.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
              <button
                type="button"
                role="switch"
                aria-checked={autoTourEnabled}
                onClick={() => setAutoTourEnabled(!autoTourEnabled)}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22D3EE] ${
                  autoTourEnabled ? 'bg-[#0EA5E9]' : 'bg-[#071B35] border border-[#1E4575]'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                    autoTourEnabled ? 'translate-x-[18px]' : 'translate-x-0.5'
                  }`}
                />
              </button>
              <span className="text-slate-300 font-medium whitespace-nowrap">
                Auto-Tour saat buka menu baru
              </span>
            </label>

            {hasAnyTourProgress && (
              <button
                type="button"
                onClick={resetTourProgress}
                className="inline-flex items-center gap-1.5 text-slate-400 hover:text-[#22D3EE] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Progres Tour</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 2. ALUR KERJA TERPADU (4 TAHAP) */}
      <section className="space-y-5">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Alur Kerja Ideal Life OS Funnel
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Ikuti 4 ritme berikut agar target jangka panjang terhubung langsung dengan tindakan harian Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STAGES.map((stage) => (
            <div
              key={stage.step}
              className="rounded-2xl bg-[#102D50] border border-[#1E4575]/80 p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono font-bold text-[#22D3EE] tabular-nums">
                    Tahap {stage.step}
                  </span>
                  <span>{stage.cadence}</span>
                </div>
                <h3 className="text-base font-bold text-white tracking-tight">
                  {stage.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {stage.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#1E4575]/70 text-xs text-slate-400">
                {stage.modules.join(' → ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. DIREKTORI PANDUAN MENU & FITUR */}
      <section className="space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
              Penjelasan Menu & Fitur ({filteredModules.length})
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Pilih kategori atau cari fitur tertentu, lalu jalankan tour interaktif langsung di menu yang diinginkan.
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari menu atau fitur..."
                className="w-full pl-10 pr-4 py-2 bg-[#061A32] border border-[#1E4575] rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#22D3EE]"
              />
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#061A32] border border-[#15385F] rounded-xl overflow-x-auto">
              {GUIDE_CATEGORY_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === tab.id
                      ? 'bg-[#0EA5E9] text-white font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Module Guide List */}
        {filteredModules.length === 0 ? (
          <div className="rounded-2xl bg-[#102D50] border border-[#1E4575] p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-white">
              Tidak ditemukan menu atau fitur untuk kata kunci &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs text-slate-400">
              Coba kata kunci lain seperti North Star, Rule of 3, Wiki Links, atau Achievement Card.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="px-4 py-2 rounded-xl bg-[#071B35] hover:bg-[#0B2545] text-xs font-semibold text-[#22D3EE] border border-[#1E4575] transition-colors"
            >
              Tampilkan Semua Modul
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredModules.map((mod) => {
              const Icon = MODULE_ICON_MAP[mod.iconName];
              const isExpanded = expandedModuleId === mod.id;
              const isTourDone = !mod.isExternal && Boolean(completedTours[mod.route]);

              return (
                <article
                  key={mod.id}
                  className="rounded-2xl bg-[#102D50] border border-[#1E4575]/80 overflow-hidden transition-colors hover:border-[#22D3EE]/35"
                >
                  {/* Module Summary Header */}
                  <div className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-4 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-[#071B35] border border-[#1E4575] flex items-center justify-center text-[#22D3EE] shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
                          <span className="font-mono tabular-nums text-[#22D3EE] font-semibold">
                            {mod.orderNumber}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{mod.categoryLabel}</span>
                          {isTourDone && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                <span>Tour selesai</span>
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                          {mod.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {mod.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Action Controls */}
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      {!mod.isExternal && (
                        <button
                          type="button"
                          onClick={() => startPageTour(mod.tourRouteKey)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0EA5E9] hover:bg-[#22D3EE] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
                        >
                          <Compass className="w-3.5 h-3.5" />
                          <span>Mulai Tour Menu</span>
                        </button>
                      )}

                      {mod.isExternal && mod.externalUrl ? (
                        <a
                          href={mod.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#071B35] hover:bg-[#0B2545] text-slate-200 hover:text-white border border-[#1E4575] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Buka FinancialKu</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#22D3EE]" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => navigate(mod.route)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#071B35] hover:bg-[#0B2545] text-slate-200 hover:text-white border border-[#1E4575] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                        >
                          <span>Buka Halaman</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#22D3EE]" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => setExpandedModuleId(isExpanded ? null : mod.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-transparent hover:bg-[#0B2545] text-slate-300 hover:text-white border border-[#1E4575]/80 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>{isExpanded ? 'Tutup Detail' : 'Lihat Detail'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Documentation Body */}
                  {isExpanded && (
                    <div className="px-5 sm:px-6 pb-6 pt-5 border-t border-[#1E4575]/70 bg-[#0B2545]/55 space-y-6">
                      <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">
                        {mod.description}
                      </p>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Key Features */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-bold text-[#22D3EE] tracking-wide">
                            Fitur Utama
                          </h4>
                          <ul className="space-y-3">
                            {mod.features.map((feat) => (
                              <li key={feat.name} className="space-y-0.5">
                                <p className="text-xs sm:text-sm font-semibold text-white">
                                  {feat.name}
                                </p>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                  {feat.detail}
                                </p>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Step-by-step Usage + Tip */}
                        <div className="space-y-4">
                          <div className="space-y-3">
                            <h4 className="text-xs font-bold text-[#22D3EE] tracking-wide">
                              Cara Menggunakan
                            </h4>
                            <ol className="space-y-2.5">
                              {mod.usageSteps.map((stepText, idx) => (
                                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                                  <span className="font-mono text-xs font-bold text-[#22D3EE] tabular-nums mt-0.5 shrink-0">
                                    0{idx + 1}.
                                  </span>
                                  <span>{stepText}</span>
                                </li>
                              ))}
                            </ol>
                          </div>

                          <div className="pt-4 border-t border-[#1E4575]/70 text-xs text-slate-300 leading-relaxed">
                            <span className="font-semibold text-amber-300">Tips Praktis: </span>
                            <span>{mod.tip}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. PERTANYAAN UMUM (FAQ) */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Jawaban singkat mengenai cara kerja fitur inti di Life OS Funnel.
          </p>
        </div>

        <div className="rounded-2xl bg-[#102D50] border border-[#1E4575]/80 divide-y divide-[#1E4575]/70 overflow-hidden">
          {GUIDE_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#15385F]/50 transition-colors"
                >
                  <span className="text-sm font-semibold text-white">
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#22D3EE] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-4xl">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
