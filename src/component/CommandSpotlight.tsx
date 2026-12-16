import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useHLE } from '../context/hleContextDef';
import { coursesCatalog } from '../data/coursesData';

interface SpotlightItem {
  id: string;
  group: 'nav' | 'course' | 'vocab' | 'action';
  icon: string;
  title: string;
  subtitle: string;
  onSelect: () => void;
}

interface CommandSpotlightProps {
  isOpen: boolean;
  onClose: () => void;
}

const CommandSpotlight: React.FC<CommandSpotlightProps> = ({ isOpen, onClose }) => {
  const { i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const navigate = useNavigate();

  const { isLoggedIn, savedVocab, soundEnabled, toggleSound, loginAsDemo } = useHLE();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
    }
  }, [isOpen]);

  const allItems: SpotlightItem[] = useMemo(() => {
    const goRestricted = (path: string) => {
      onClose();
      if (!isLoggedIn) {
        window.dispatchEvent(new Event('showLoginModal'));
        return;
      }
      navigate(path);
    };

    const goRoute = (path: string) => {
      onClose();
      navigate(path);
    };

    const navItems: SpotlightItem[] = [
      {
        id: 'nav-ai',
        group: 'nav',
        icon: '🤖',
        title: isEn ? 'AI Conversation Tutor (Henny)' : 'Tutor Percakapan AI (Henny)',
        subtitle: isEn ? 'Learning Hub • Roleplay & Grammar Coach' : 'Ruang Belajar • Roleplay & Koreksi Grammar',
        onSelect: () => goRoute('/learning?tab=percakapan'),
      },
      {
        id: 'nav-read',
        group: 'nav',
        icon: '📖',
        title: isEn ? 'Interactive Reading Comprehension' : 'Pemahaman Membaca Interaktif',
        subtitle: isEn ? 'Learning Hub • Clickable Vocabulary' : 'Ruang Belajar • Kamus Klik Langsung',
        onSelect: () => goRoute('/learning?tab=membaca'),
      },
      {
        id: 'nav-listen',
        group: 'nav',
        icon: '🎧',
        title: isEn ? 'Listening Practice Lab' : 'Lab Latihan Mendengarkan',
        subtitle: isEn ? 'Learning Hub • Real Audio + Speed Control' : 'Ruang Belajar • Audio Nyata & Kontrol Kecepatan',
        onSelect: () => goRoute('/learning?tab=mendengarkan'),
      },
      {
        id: 'nav-cards',
        group: 'nav',
        icon: '🃏',
        title: isEn ? 'Vocabulary Flashcards & Mic Check' : 'Kartu Kata & Cek Pelafalan',
        subtitle: `${savedVocab.length} ${isEn ? 'saved words' : 'kata tersimpan'}`,
        onSelect: () => goRoute('/learning?tab=kartu_kata'),
      },
      {
        id: 'nav-sprint',
        group: 'nav',
        icon: '⚡',
        title: isEn ? '60-Second Speed Sprint' : 'Tantangan Kilat 60 Detik',
        subtitle: isEn ? 'Learning Hub • Sentence Builder & Combo XP' : 'Ruang Belajar • Susun Kalimat & Bonus Combo',
        onSelect: () => goRoute('/learning?tab=tantangan'),
      },
      {
        id: 'nav-courses',
        group: 'nav',
        icon: '🎓',
        title: isEn ? 'Explore Courses & CEFR Test' : 'Jelajahi Kursus & Tes CEFR',
        subtitle: isEn ? 'Courses • Lessons & Official Certificate' : 'Kursus • Kelas Interaktif & Sertifikat',
        onSelect: () => goRoute('/courses'),
      },
      {
        id: 'nav-community',
        group: 'nav',
        icon: '🌍',
        title: isEn ? 'Global Community & Voice Lounge' : 'Komunitas Global & Ruang Suara',
        subtitle: isEn ? 'Forum threads, replies & live rooms' : 'Diskusi forum, balasan & ruang suara',
        onSelect: () => goRestricted('/community'),
      },
      {
        id: 'nav-rank',
        group: 'nav',
        icon: '🏆',
        title: isEn ? 'HLE Arena Leaderboard' : 'Papan Peringkat Arena HLE',
        subtitle: isEn ? 'Silver, Gold & Diamond live rankings' : 'Liga Perak, Emas & Berlian real-time',
        onSelect: () => goRestricted('/rank'),
      },
    ];

    const courseItems: SpotlightItem[] = coursesCatalog.map((c) => ({
      id: `course-${c.id}`,
      group: 'course',
      icon: '📘',
      title: isEn ? c.titleEn : c.titleId,
      subtitle: `${c.language} • ${c.instructor} • ${c.priceNumeric === 0 && isEn ? 'Free' : c.price}`,
      onSelect: () => goRoute(`/courses?course=${c.id}`),
    }));

    const vocabItems: SpotlightItem[] = savedVocab.slice(0, 8).map((v) => ({
      id: `vocab-${v.id}`,
      group: 'vocab',
      icon: '🔤',
      title: `${v.word} ${v.phonetic}`,
      subtitle: `${isEn ? v.meaningEn : v.meaningId} (${v.partOfSpeech})`,
      onSelect: () => goRoute('/learning?tab=kartu_kata'),
    }));

    const actionItems: SpotlightItem[] = [
      {
        id: 'act-lang',
        group: 'action',
        icon: isEn ? '🇮🇩' : '🇬🇧',
        title: isEn ? 'Switch Language to Indonesia' : 'Ganti Bahasa ke English',
        subtitle: isEn ? 'Translate entire HLE interface' : 'Terjemahkan seluruh tampilan ke bahasa Inggris',
        onSelect: () => {
          void i18n.changeLanguage(isEn ? 'id' : 'en');
          onClose();
        },
      },
      {
        id: 'act-sound',
        group: 'action',
        icon: soundEnabled ? '🔇' : '🔊',
        title: soundEnabled
          ? isEn
            ? 'Mute Sound Effects'
            : 'Matikan Efek Suara'
          : isEn
            ? 'Enable Sound Effects'
            : 'Nyalakan Efek Suara',
        subtitle: isEn ? 'Toggle Web Audio chimes' : 'Atur suara notifikasi & kuis',
        onSelect: () => {
          toggleSound();
          onClose();
        },
      },
      ...(!isLoggedIn
        ? [
            {
              id: 'act-demo',
              group: 'action' as const,
              icon: '🔑',
              title: isEn ? 'Quick Demo Sign In (Agung Dimas)' : 'Masuk Cepat Akun Demo (Agung Dimas)',
              subtitle: isEn ? 'Unlock Rank Arena, Community & XP sync' : 'Buka Arena Liga, Komunitas & sinkronisasi XP',
              onSelect: () => {
                loginAsDemo();
                onClose();
              },
            },
          ]
        : []),
    ];

    return [...navItems, ...courseItems, ...vocabItems, ...actionItems];
  }, [isEn, isLoggedIn, savedVocab, soundEnabled, navigate, onClose, i18n, toggleSound, loginAsDemo]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 9);
    return allItems.filter(
      (item) => item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    );
  }, [query, allItems]);

  const clampedIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[clampedIndex]) {
      e.preventDefault();
      filtered[clampedIndex].onSelect();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[140] flex items-start justify-center pt-16 sm:pt-24 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onKeyDown={handleKeyDown}
        className="bg-white w-full max-w-xl rounded-[1.75rem] shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100">
          <svg className="w-5 h-5 text-[#007074] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder={
              isEn
                ? 'Jump to modules, courses, vocabulary, or actions...'
                : 'Cari modul belajar, kursus, kosakata, atau aksi cepat...'
            }
            className="flex-1 bg-transparent text-sm sm:text-base font-semibold text-slate-800 placeholder:text-slate-400 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-black text-slate-400 bg-slate-100 hover:bg-slate-200 px-2.5 py-1 rounded-lg"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2.5 space-y-1">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm font-semibold text-slate-400">
              {isEn ? `No results for "${query}"` : `Tidak ditemukan hasil untuk "${query}"`}
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={item.onSelect}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`w-full text-left px-4 py-3 rounded-2xl flex items-center gap-3.5 transition-colors ${
                  idx === clampedIndex ? 'bg-cyan-50 text-[#003B40]' : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span className="w-9 h-9 rounded-xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-lg shrink-0">
                  {item.icon}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold truncate">{item.title}</p>
                  <p className="text-xs font-medium text-slate-400 truncate">{item.subtitle}</p>
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 shrink-0">
                  {item.group === 'course'
                    ? isEn
                      ? 'Course'
                      : 'Kursus'
                    : item.group === 'vocab'
                      ? isEn
                        ? 'Vocab'
                        : 'Kata'
                      : item.group === 'action'
                        ? isEn
                          ? 'Action'
                          : 'Aksi'
                        : 'Go'}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="bg-slate-50 px-5 py-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-400">
          <span>↑↓ {isEn ? 'Navigate' : 'Navigasi'} • ↵ {isEn ? 'Select' : 'Buka'}</span>
          <span>HLE Quick Spotlight</span>
        </div>
      </div>
    </div>
  );
};

export default CommandSpotlight;
