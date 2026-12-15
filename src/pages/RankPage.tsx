import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useHLE } from '../context/hleContextDef';
import { ACHIEVEMENTS } from '../data/questsAndAchievements';
import type { LeagueName } from '../types/hle';

interface Competitor {
  id: string;
  name: string;
  xp: number;
  avatarColor: string;
  flag: string;
  isCurrentUser?: boolean;
}

interface RankedCompetitor extends Competitor {
  rank: number;
  status: 'Secure' | 'Promotion Zone' | 'Demotion Risk' | 'Demotion';
}

interface LeagueTheme {
  from: string;
  to: string;
  text: string;
  glow: string;
}

const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

const CrownIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-amber-400 drop-shadow-md" viewBox="0 0 24 24" fill="currentColor">
    <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
  </svg>
);

const ClockIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-[#007074]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const InfoIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

const ArrowUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="19" x2="12" y2="5" />
    <polyline points="5 12 12 5 19 12" />
  </svg>
);

const ShieldIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

const RefreshIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-amber-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <polyline points="3 3 3 8 8 8" />
  </svg>
);

const Avatar = ({ name, colorClass }: { name: string; colorClass: string }) => {
  const initial = name.charAt(0).toUpperCase();
  return (
    <div className={`w-full h-full rounded-full flex items-center justify-center font-extrabold text-white text-lg ${colorClass}`}>
      {initial}
    </div>
  );
};

const BASE_LEAGUES: Record<LeagueName, { theme: LeagueTheme; competitors: Competitor[] }> = {
  Silver: {
    theme: {
      from: 'from-slate-600',
      to: 'to-slate-800',
      text: 'text-slate-100',
      glow: 'shadow-slate-500/30',
    },
    competitors: [
      { id: 's1', name: 'Alex Johnson', xp: 5500, avatarColor: 'bg-emerald-500', flag: 'UK' },
      { id: 's2', name: 'Oliver Smith', xp: 4850, avatarColor: 'bg-blue-500', flag: 'US' },
      { id: 's3', name: 'Maria Garcia', xp: 4100, avatarColor: 'bg-indigo-500', flag: 'ES' },
      { id: 's4', name: 'Yuki Tanaka', xp: 3200, avatarColor: 'bg-pink-400', flag: 'JP' },
      { id: 's5', name: 'Rina Lestari', xp: 2450, avatarColor: 'bg-teal-500', flag: 'ID' },
      { id: 's6', name: 'David Chen', xp: 900, avatarColor: 'bg-slate-500', flag: 'SG' },
      { id: 's7', name: 'Siti Nur', xp: 750, avatarColor: 'bg-orange-400', flag: 'MY' },
    ],
  },
  Gold: {
    theme: {
      from: 'from-amber-500',
      to: 'to-amber-700',
      text: 'text-amber-50',
      glow: 'shadow-amber-500/40',
    },
    competitors: [
      { id: 'g1', name: 'Hiroshi Sato', xp: 15200, avatarColor: 'bg-red-500', flag: 'JP' },
      { id: 'g2', name: 'Chloe Dupont', xp: 14900, avatarColor: 'bg-teal-500', flag: 'FR' },
      { id: 'g3', name: 'Lee Wei', xp: 13400, avatarColor: 'bg-blue-600', flag: 'CN' },
      { id: 'g4', name: 'John Smith', xp: 11800, avatarColor: 'bg-slate-700', flag: 'AU' },
      { id: 'g5', name: 'Nadia Ayu', xp: 10950, avatarColor: 'bg-pink-400', flag: 'ID' },
      { id: 'g6', name: 'Emma Watson', xp: 8200, avatarColor: 'bg-rose-500', flag: 'CA' },
      { id: 'g7', name: 'Sokha Heng', xp: 6100, avatarColor: 'bg-pink-500', flag: 'KH' },
    ],
  },
  Diamond: {
    theme: {
      from: 'from-cyan-400',
      to: 'to-cyan-600',
      text: 'text-cyan-50',
      glow: 'shadow-cyan-400/50',
    },
    competitors: [
      { id: 'd1', name: 'Yuki Takahashi', xp: 94500, avatarColor: 'bg-rose-600', flag: 'JP' },
      { id: 'd2', name: 'Alexei Volkov', xp: 89200, avatarColor: 'bg-sky-600', flag: 'RU' },
      { id: 'd3', name: 'Maria Costa', xp: 82100, avatarColor: 'bg-emerald-600', flag: 'BR' },
      { id: 'd4', name: 'David Park', xp: 78400, avatarColor: 'bg-slate-700', flag: 'US' },
      { id: 'd5', name: 'Jin Woo', xp: 52000, avatarColor: 'bg-slate-600', flag: 'KR' },
      { id: 'd6', name: 'Emma Wright', xp: 39800, avatarColor: 'bg-rose-500', flag: 'UK' },
      { id: 'd7', name: 'Lucas Weber', xp: 36500, avatarColor: 'bg-indigo-500', flag: 'DE' },
    ],
  },
};

function getRemainingSeasonTime(): { days: number; hours: number; minutes: number; seconds: number } {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 (Sun) - 6 (Sat)
  const daysUntilSunday = dayOfWeek === 0 ? 7 : 7 - dayOfWeek;
  const end = new Date(now);
  end.setDate(now.getDate() + daysUntilSunday);
  end.setHours(23, 59, 59, 999);
  const diffMs = Math.max(0, end.getTime() - now.getTime());

  const totalSec = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  return { days, hours, minutes, seconds };
}

const RankPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const { user, xp, currentLeague, unlockedAchievements } = useHLE();

  const [activeLeague, setActiveLeague] = useState<LeagueName>(currentLeague);
  const [isRulesModalOpen, setIsRulesModalOpen] = useState(false);
  const [countdown, setCountdown] = useState(getRemainingSeasonTime);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getRemainingSeasonTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const leagueConfig = BASE_LEAGUES[activeLeague];

  const rankedList: RankedCompetitor[] = useMemo(() => {
    const rawList: Competitor[] = [...leagueConfig.competitors];
    if (activeLeague === currentLeague) {
      rawList.push({
        id: 'current-user',
        name: user.name,
        xp,
        avatarColor: 'bg-[#007074]',
        flag: 'ID',
        isCurrentUser: true,
      });
    }

    rawList.sort((a, b) => b.xp - a.xp);

    return rawList.map((entry, idx) => {
      const rank = idx + 1;
      const total = rawList.length;
      let status: RankedCompetitor['status'] = 'Secure';
      if (rank <= 3) status = 'Promotion Zone';
      else if (rank === total - 2) status = 'Demotion Risk';
      else if (rank >= total - 1) status = 'Demotion';
      return { ...entry, rank, status };
    });
  }, [leagueConfig.competitors, activeLeague, currentLeague, user.name, xp]);

  // Podium layout order: [#2, #1, #3]
  const podiumOrder = useMemo(() => {
    const first = rankedList[0];
    const second = rankedList[1];
    const third = rankedList[2];
    return [second, first, third].filter((item): item is RankedCompetitor => Boolean(item));
  }, [rankedList]);

  const otherUsers = rankedList.slice(3);
  const currentUserEntry = rankedList.find((r) => r.isCurrentUser);
  const personAbove =
    currentUserEntry && currentUserEntry.rank > 1 ? rankedList[currentUserEntry.rank - 2] : null;
  const xpGapToNextRank = personAbove && currentUserEntry ? Math.max(1, personAbove.xp - currentUserEntry.xp + 1) : 0;

  const getLeagueTitle = (league: LeagueName) => {
    if (league === 'Silver') return t('silver_title');
    if (league === 'Gold') return t('gold_title');
    return t('diamond_title');
  };

  const getLeagueDesc = (league: LeagueName) => {
    if (league === 'Silver') return t('silver_desc');
    if (league === 'Gold') return t('gold_desc');
    return t('diamond_desc');
  };

  const getLeagueLabel = (league: LeagueName) => {
    if (league === 'Silver') return isEn ? 'Silver' : 'Perak';
    if (league === 'Gold') return isEn ? 'Gold' : 'Emas';
    return isEn ? 'Diamond' : 'Berlian';
  };

  const getStatusTranslation = (status: RankedCompetitor['status']) => {
    switch (status) {
      case 'Secure':
        return t('status_secure');
      case 'Promotion Zone':
        return t('status_promotion_zone');
      case 'Demotion Risk':
        return t('status_demotion_risk');
      case 'Demotion':
        return t('status_demotion');
    }
  };

  return (
    <div className="bg-[#EBF4F6] min-h-screen pt-24 pb-20 md:pb-12 font-sans relative selection:bg-cyan-200 selection:text-cyan-900">
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-300 rounded-full blur-[120px] opacity-20 pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-teal-500 rounded-full blur-[100px] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 sticky top-28">
              <h3 className="font-extrabold text-slate-800 text-sm mb-6 flex items-center gap-2">
                <TrophyIcon /> {t('sidebar_title')}
              </h3>

              <nav className="flex flex-col gap-2">
                {(['Silver', 'Gold', 'Diamond'] as LeagueName[]).map((league) => (
                  <button
                    key={league}
                    onClick={() => setActiveLeague(league)}
                    className={`flex items-center justify-between gap-3 px-4 py-3.5 text-sm font-bold rounded-xl transition-all w-full text-left border ${
                      activeLeague === league
                        ? 'bg-cyan-50 text-[#007074] border-cyan-100 shadow-sm scale-[1.02]'
                        : 'text-slate-500 hover:bg-slate-50 border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{getLeagueLabel(league)} {t('league_suffix')}</span>
                      {league === currentLeague && (
                        <span className="text-[9px] font-black uppercase bg-[#007074] text-white px-1.5 py-0.5 rounded">
                          {t('you_tag')}
                        </span>
                      )}
                    </span>
                    {activeLeague === league && <span className="flex h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />}
                  </button>
                ))}
              </nav>

              {/* Dynamic Rival Gap Motivation Card */}
              <div className="mt-6 pt-6 border-t border-slate-100">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">
                  {isEn ? 'Your Live Arena Status' : 'Status Arena Anda'}
                </p>
                <div className="bg-gradient-to-br from-[#003B40] to-[#007074] rounded-2xl p-4 text-white shadow-md">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-cyan-200">{getLeagueLabel(currentLeague)}</span>
                    <span className="text-sm font-black">⚡ {xp.toLocaleString()} XP</span>
                  </div>
                  {currentUserEntry && activeLeague === currentLeague ? (
                    currentUserEntry.rank === 1 ? (
                      <p className="text-xs font-semibold text-amber-200 leading-relaxed mb-3">
                        👑 {isEn ? 'You are #1 Master in this league!' : 'Anda memuncaki peringkat #1 di liga ini!'}
                      </p>
                    ) : (
                      <p className="text-xs font-semibold text-cyan-50 leading-relaxed mb-3">
                        {isEn
                          ? `Rank #${currentUserEntry.rank}. Need +${xpGapToNextRank.toLocaleString()} XP to pass ${personAbove?.name}!`
                          : `Peringkat #${currentUserEntry.rank}. Butuh +${xpGapToNextRank.toLocaleString()} XP untuk menyalip ${personAbove?.name}!`}
                      </p>
                    )
                  ) : (
                    <p className="text-xs font-semibold text-cyan-100 leading-relaxed mb-3">
                      {isEn
                        ? `Viewing ${getLeagueLabel(activeLeague)}. Reach ${activeLeague === 'Diamond' ? '40,000' : '10,000'} XP to enter!`
                        : `Melihat Liga ${getLeagueLabel(activeLeague)}. Capai ${activeLeague === 'Diamond' ? '40.000' : '10.000'} XP untuk masuk!`}
                    </p>
                  )}
                  <Link
                    to="/learning"
                    className="block text-center bg-white text-[#003B40] hover:bg-cyan-50 font-extrabold text-xs py-2.5 rounded-xl transition-colors"
                  >
                    {isEn ? 'Earn More XP →' : 'Kejar XP Sekarang →'}
                  </Link>
                </div>

                {/* Unlocked Badges Strip */}
                <div className="mt-4 bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                  <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-600 mb-2">
                    <span>{isEn ? 'Arena Badges' : 'Lencana Prestasi'}</span>
                    <span className="text-[#007074]">
                      {unlockedAchievements.length}/{ACHIEVEMENTS.length}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {ACHIEVEMENTS.map((badge) => {
                      const active = unlockedAchievements.includes(badge.id);
                      return (
                        <span
                          key={badge.id}
                          title={`${isEn ? badge.titleEn : badge.titleId}: ${isEn ? badge.descEn : badge.descId}`}
                          className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm border ${
                            active
                              ? 'bg-white border-cyan-200 shadow-sm'
                              : 'bg-slate-100 border-slate-200 opacity-40 grayscale'
                          }`}
                        >
                          {badge.icon}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="col-span-1 lg:col-span-9 flex flex-col">
            <div className={`bg-white rounded-[2.5rem] p-6 sm:p-10 shadow-sm border border-slate-100 mb-8 relative overflow-hidden transition-all duration-500 ${leagueConfig.theme.glow}`}>
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4 pb-8 border-b border-slate-100 relative z-10">
                <div>
                  <span className={`inline-block px-3 py-1 bg-gradient-to-br ${leagueConfig.theme.from} ${leagueConfig.theme.to} ${leagueConfig.theme.text} text-[10px] font-extrabold rounded-full uppercase tracking-widest mb-3`}>
                    {getLeagueLabel(activeLeague)} {t('league_suffix')}
                  </span>
                  <h1 className="text-3xl font-extrabold text-[#003B40] tracking-tight">{getLeagueTitle(activeLeague)}</h1>
                  <p className="text-slate-500 max-w-lg text-sm mt-1.5 font-medium leading-relaxed">{getLeagueDesc(activeLeague)}</p>
                </div>
              </div>

              {/* DYNAMIC PODIUM */}
              <div className="flex justify-center items-center gap-2 sm:gap-6 mb-16 pt-8 relative max-w-lg mx-auto">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-br from-cyan-200 via-white to-white rounded-full blur-[70px] opacity-30" />

                {podiumOrder.map((winner) => (
                  <div
                    key={winner.id}
                    className={`flex flex-col items-center relative group ${
                      winner.rank === 1 ? 'w-40 sm:w-56 scale-[1.12] z-20' : 'w-24 sm:w-32 z-10'
                    }`}
                  >
                    {winner.rank === 1 && (
                      <div className="absolute -top-12 animate-bounce z-30 flex flex-col items-center">
                        <CrownIcon />
                        <span className="text-[10px] bg-slate-900 text-amber-300 font-extrabold px-3 py-1 rounded-full border border-amber-300/30">
                          {t('master_tag')}
                        </span>
                      </div>
                    )}

                    <div
                      className={`relative z-10 w-20 h-20 sm:w-28 sm:h-28 rounded-full border-4 ${
                        winner.rank === 1 ? 'border-amber-400' : winner.isCurrentUser ? 'border-cyan-400' : 'border-white'
                      } shadow-xl overflow-hidden mb-[-1.5rem] bg-slate-100 group-hover:-translate-y-2 transition-transform duration-300`}
                    >
                      <Avatar name={winner.name} colorClass={winner.avatarColor} />
                      <div className="absolute bottom-1 right-1 bg-slate-800 text-white text-[9px] font-bold rounded-tl-lg px-1.5 py-0.5">
                        {winner.flag}
                      </div>
                    </div>

                    <div
                      className={`text-center pt-8 pb-3 px-3 w-full rounded-t-xl rounded-b-2xl shadow-inner ${
                        winner.rank === 1 ? 'bg-white/95' : 'bg-slate-100/60'
                      } relative z-0 backdrop-blur-sm border ${
                        winner.isCurrentUser ? 'border-cyan-400 ring-2 ring-cyan-200/60' : 'border-slate-200/50'
                      }`}
                    >
                      <h3 className={`font-extrabold text-slate-800 ${winner.rank === 1 ? 'text-base sm:text-lg' : 'text-xs sm:text-sm'} flex items-center justify-center flex-wrap gap-1 leading-snug`}>
                        <span>{winner.name}</span>
                        {winner.isCurrentUser && (
                          <span className="text-[9px] bg-cyan-500 text-white px-1.5 py-0.5 rounded uppercase tracking-wider">
                            {t('you_tag')}
                          </span>
                        )}
                      </h3>
                      <p className={`text-xs font-black mt-2 ${winner.rank === 1 ? 'text-amber-500' : 'text-slate-500'}`}>
                        {winner.xp.toLocaleString()} XP
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* LIVE COUNTDOWN TIMER & RULES BUTTON */}
              <div className="bg-cyan-50/50 border border-cyan-100/70 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center mb-10 shadow-inner gap-4">
                <div className="flex items-center gap-3">
                  <ClockIcon />
                  <div>
                    <p className="text-[10px] font-extrabold text-cyan-600 uppercase tracking-widest mb-0.5">{t('timer_title')}</p>
                    <p className="text-lg sm:text-xl font-black text-slate-800 tracking-tight tabular-nums">
                      {countdown.days} {t('days')}, {String(countdown.hours).padStart(2, '0')}h :{' '}
                      {String(countdown.minutes).padStart(2, '0')}m : {String(countdown.seconds).padStart(2, '0')}s
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsRulesModalOpen(true)}
                  className="text-xs font-extrabold text-white bg-[#007074] hover:bg-[#005C60] transition-all px-6 py-3 rounded-xl shadow-md active:scale-95 whitespace-nowrap"
                >
                  {t('view_rules')}
                </button>
              </div>

              {/* SORTED LEADERBOARD LIST */}
              <div className="flex flex-col gap-3 relative">
                {otherUsers.map((entry, idx) => {
                  const showDemotionDivider =
                    (entry.status === 'Demotion Risk' || entry.status === 'Demotion') &&
                    (idx === 0 || (otherUsers[idx - 1].status !== 'Demotion Risk' && otherUsers[idx - 1].status !== 'Demotion'));

                  return (
                    <React.Fragment key={entry.id}>
                      {showDemotionDivider && (
                        <div className="flex items-center gap-4 my-3 opacity-85">
                          <div className="h-px bg-rose-200 flex-1" />
                          <span className="text-[9px] uppercase font-black tracking-widest text-rose-500 bg-rose-50 px-3 py-1 rounded-full">
                            ⚠️ {t('degradation_line')} ⚠️
                          </span>
                          <div className="h-px bg-rose-200 flex-1" />
                        </div>
                      )}

                      <div
                        className={`flex items-center justify-between p-4 rounded-xl transition-all duration-300 border ${
                          entry.isCurrentUser
                            ? 'bg-white border-2 border-cyan-400 shadow-md scale-[1.01]'
                            : entry.status === 'Demotion Risk' || entry.status === 'Demotion'
                              ? 'bg-rose-50/40 border-rose-100 opacity-90'
                              : 'bg-slate-50/50 hover:bg-slate-100/70 border-slate-100'
                        }`}
                      >
                        <div className="flex items-center gap-3 sm:gap-5">
                          <span
                            className={`w-8 text-center font-black text-xl leading-none ${
                              entry.isCurrentUser
                                ? 'text-[#007074]'
                                : entry.status === 'Demotion Risk' || entry.status === 'Demotion'
                                  ? 'text-rose-400'
                                  : 'text-slate-300'
                            }`}
                          >
                            #{entry.rank}
                          </span>

                          <div className="relative w-12 h-12 shrink-0">
                            <div
                              className={`w-full h-full rounded-full border-2 shadow-sm overflow-hidden ${
                                entry.isCurrentUser ? 'border-cyan-400' : 'border-white'
                              }`}
                            >
                              <Avatar name={entry.name} colorClass={entry.avatarColor} />
                            </div>
                            <span className="absolute -bottom-1 -right-1 bg-slate-800 text-white text-[8px] font-bold rounded px-1 border border-white">
                              {entry.flag}
                            </span>
                          </div>

                          <div>
                            <h4 className={`font-extrabold text-sm ${entry.isCurrentUser ? 'text-[#007074]' : 'text-slate-800'}`}>
                              {entry.name}
                              {entry.isCurrentUser && (
                                <span className="text-[9px] ml-2 bg-cyan-500 text-white font-black px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm">
                                  {t('you_tag')}
                                </span>
                              )}
                            </h4>
                            {entry.status === 'Demotion Risk' && (
                              <p className="text-[10px] font-extrabold text-rose-500 mt-0.5">⚠️ {getStatusTranslation(entry.status)}</p>
                            )}
                            {entry.status === 'Demotion' && (
                              <p className="text-[10px] font-extrabold text-rose-600 mt-0.5">▼ {getStatusTranslation(entry.status)}</p>
                            )}
                            {entry.status === 'Secure' && (
                              <p className="text-[10px] font-extrabold text-cyan-600 mt-0.5">{getStatusTranslation(entry.status)}</p>
                            )}
                          </div>
                        </div>

                        <div className="text-right flex items-center gap-2">
                          <span
                            className={`font-black text-lg ${
                              entry.isCurrentUser ? 'text-[#007074]' : entry.status === 'Demotion' ? 'text-rose-600' : 'text-slate-600'
                            }`}
                          >
                            {entry.xp.toLocaleString()}{' '}
                            <span className={`text-[10px] uppercase tracking-wider ${entry.isCurrentUser ? 'text-cyan-600' : 'text-slate-400'}`}>
                              XP
                            </span>
                          </span>
                          {entry.status === 'Demotion' && <span className="text-rose-500">▼</span>}
                          {entry.status === 'Secure' && <span className="text-cyan-500">━</span>}
                        </div>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* RULES MODAL */}
      {isRulesModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2rem] p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-cyan-100 rounded-full blur-2xl opacity-60" />
            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-amber-100 rounded-full blur-2xl opacity-60" />

            <div className="flex justify-between items-center mb-6 relative z-10">
              <h2 className="text-xl font-extrabold text-[#003B40] flex items-center gap-2">
                <InfoIcon /> {t('rules_title')}
              </h2>
              <button
                onClick={() => setIsRulesModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 transition-colors"
              >
                <span className="text-xl font-bold">✕</span>
              </button>
            </div>

            <div className="space-y-6 relative z-10">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 text-[#007074] flex items-center justify-center shrink-0 border border-cyan-100">
                  <ShieldIcon />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-1">{t('rule_1_title')}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">{t('rule_1_desc')}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center shrink-0 border border-emerald-100">
                  <ArrowUpIcon />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-1">{t('rule_2_title')}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">{t('rule_2_desc')}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center shrink-0 border border-amber-100">
                  <RefreshIcon />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm mb-1">{t('rule_3_title')}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium">{t('rule_3_desc')}</p>
                </div>
              </div>
            </div>

            <div className="mt-8 relative z-10">
              <button
                onClick={() => setIsRulesModalOpen(false)}
                className="w-full px-6 py-3.5 font-extrabold text-white bg-[#007074] hover:bg-[#005C60] rounded-xl transition-all shadow-md shadow-teal-900/20 active:scale-95 text-sm"
              >
                {t('btn_understand')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RankPage;
