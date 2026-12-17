import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useHLE } from '../context/hleContextDef';
import type { ForumPost } from '../types/hle';

const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);
const BookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);
const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);
const UpvoteIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="18 15 12 9 6 15" />
  </svg>
);
const MessageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);
const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
const PinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="17" x2="12" y2="22" />
    <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.6V6a3 3 0 0 0-3-3h-0a3 3 0 0 0-3 3v4.6a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z" />
  </svg>
);
const VoiceIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
  </svg>
);
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);
const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
  </svg>
);

interface VoiceRoomInfo {
  id: string;
  title: string;
  topicPromptId: string;
  topicPromptEn: string;
  members: { name: string; seed: string; speaking: boolean }[];
}

const VOICE_ROOMS: VoiceRoomInfo[] = [
  {
    id: 'en-lounge',
    title: '🇬🇧 English Practice Lounge',
    topicPromptId: 'Ceritakan 1 kebiasaan belajar bahasa yang paling efektif buat kamu!',
    topicPromptEn: 'Share one daily language learning habit that worked best for you!',
    members: [
      { name: 'Elena Putri', seed: 'Elena', speaking: true },
      { name: 'Kevin S.', seed: 'Kevin', speaking: false },
      { name: 'Chloe D.', seed: 'Chloe', speaking: false },
    ],
  },
  {
    id: 'jp-club',
    title: '🇯🇵 Klub Anime & Manga (JP)',
    topicPromptId: 'Frasa bahasa Jepang favorit apa yang sering kamu dengar di anime?',
    topicPromptEn: 'What is your favorite Japanese phrase learned from anime or manga?',
    members: [
      { name: 'Hiroshi Sato', seed: 'Hiroshi', speaking: true },
      { name: 'Ayu Pratiwi', seed: 'Ayu', speaking: false },
    ],
  },
];

const CommunityPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const isEn = i18n.language === 'en';

  const {
    user,
    xp,
    level,
    posts,
    upvotedPostIds,
    helpfulReplyIds,
    remindedEventIds,
    pollVoteOption,
    pollCounts,
    createForumPost,
    addForumReply,
    toggleUpvotePost,
    toggleReplyHelpful,
    incrementPostView,
    voteCommunityPoll,
    toggleEventReminder,
    awardXp,
    showToast,
  } = useHLE();

  const [activeFilterIndex, setActiveFilterIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'popular' | 'latest'>('popular');
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);

  // Create Topic Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategoryIndex, setNewCategoryIndex] = useState('2');
  const [newMessage, setNewMessage] = useState('');

  // Reply input state
  const [replyText, setReplyText] = useState('');

  // Voice Lounge Modal state
  const [activeVoiceRoom, setActiveVoiceRoom] = useState<VoiceRoomInfo | null>(null);
  const [isMicOn, setIsMicOn] = useState(false);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [reactionBanner, setReactionBanner] = useState<string | null>(null);

  const categories = [
    isEn ? 'All Topics' : 'Semua Topik',
    isEn ? 'Language Exchange' : 'Tukar Bahasa',
    isEn ? 'Study Tips' : 'Tips Belajar',
    isEn ? 'Introductions' : 'Perkenalan',
  ];

  const selectedPost: ForumPost | null = useMemo(
    () => posts.find((p) => p.id === selectedPostId) ?? null,
    [posts, selectedPostId]
  );

  const topContributors = useMemo(() => {
    const others = [
      { id: 'u-h', name: 'Hiroshi Sato', sub: 'Tokyo', xp: 15200, level: 16 },
      { id: 'u-c', name: 'Chloe Dupont', sub: 'Paris', xp: 14900, level: 15 },
      { id: 'u-me', name: user.name, sub: 'Denpasar', xp, level },
    ];
    return others.sort((a, b) => b.xp - a.xp);
  }, [user.name, xp, level]);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts
      .filter((post) => (activeFilterIndex === 0 ? true : post.categoryIndex === activeFilterIndex))
      .filter((post) => {
        if (!q) return true;
        const title = (isEn ? post.titleEn : post.titleId).toLowerCase();
        const content = (isEn ? post.contentEn : post.contentId).toLowerCase();
        return title.includes(q) || content.includes(q) || post.author.toLowerCase().includes(q);
      })
      .sort((a, b) => {
        if (Number(b.isPinned) !== Number(a.isPinned)) {
          return Number(b.isPinned) - Number(a.isPinned);
        }
        if (sortBy === 'popular') return b.upvotes - a.upvotes;
        return b.id - a.id;
      });
  }, [posts, activeFilterIndex, searchQuery, sortBy, isEn]);

  const handleCreateTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newMessage.trim()) return;
    createForumPost(newTitle.trim(), Number(newCategoryIndex) || 2, newMessage.trim());
    setNewTitle('');
    setNewMessage('');
    setIsModalOpen(false);
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPost || !replyText.trim()) return;
    addForumReply(selectedPost.id, replyText.trim());
    setReplyText('');
  };

  const handleJoinVoiceRoom = (room: VoiceRoomInfo) => {
    setActiveVoiceRoom(room);
    setIsMicOn(false);
    setIsHandRaised(false);
    setReactionBanner(null);
    awardXp(15, `Gabung ${room.title}`);
  };

  const triggerReaction = (emoji: string) => {
    setReactionBanner(`${user.name} sent ${emoji}`);
    showToast(`${emoji} Reaksi terkirim ke ruang suara!`, 'info');
  };

  const isSatReminded = remindedEventIds.includes('sat-audio-live');

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-24 pb-20 md:pb-12 font-sans relative selection:bg-cyan-200 selection:text-cyan-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT SIDEBAR */}
          <aside className="hidden lg:flex lg:col-span-3 flex-col gap-6">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300">
              <div className="flex items-center gap-4 mb-8">
                <div className="relative shrink-0">
                  <img
                    src={user.avatarUrl}
                    alt="Profil"
                    className="w-14 h-14 rounded-full border-2 border-cyan-100 object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-amber-400 text-white text-[9px] font-extrabold px-1.5 py-0.5 rounded-md border border-white">
                    Lvl {level}
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="font-extrabold text-slate-800 text-sm leading-tight truncate">{user.name}</h3>
                  <p className="text-[11px] text-[#007074] font-extrabold mt-0.5">⚡ {xp.toLocaleString()} XP</p>
                </div>
              </div>

              <nav className="w-full flex flex-col gap-2 mb-2">
                <Link to="/" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-[#007074] rounded-xl transition-all">
                  <HomeIcon /> {t('nav_home')}
                </Link>
                <Link to="/learning" className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-500 hover:bg-slate-50 hover:text-[#007074] rounded-xl transition-all">
                  <BookIcon /> {t('nav_learning')}
                </Link>
                <div className="flex items-center gap-3 px-4 py-3 text-sm font-extrabold text-[#007074] bg-cyan-50 border border-cyan-100/50 rounded-xl transition-all shadow-sm">
                  <UsersIcon /> {t('nav_community')}
                </div>
              </nav>
            </div>

            {/* Interactive Voice Rooms */}
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-400 to-teal-500" />
              <div className="flex items-center justify-between mb-5 mt-1">
                <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                  <VoiceIcon /> {t('voice_room')}
                </h3>
                <span className="flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {VOICE_ROOMS.map((room) => (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => handleJoinVoiceRoom(room)}
                    className="group text-left p-3 rounded-xl hover:bg-cyan-50/70 border border-transparent hover:border-cyan-200 transition-all w-full"
                  >
                    <h4 className="text-xs font-bold text-[#007074] mb-2">{room.title}</h4>
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {room.members.map((m) => (
                          <img
                            key={m.name}
                            className="w-6 h-6 rounded-full border-2 border-white"
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${m.seed}`}
                            alt={m.name}
                          />
                        ))}
                      </div>
                      <span className="text-[10px] font-extrabold text-emerald-600 ml-auto group-hover:underline">
                        {t('btn_join')} →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* CENTER FORUM FEED */}
          <main className="col-span-1 lg:col-span-6 flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4 bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
              <div>
                <h1 className="text-2xl font-extrabold text-[#003B40] tracking-tight">{t('comm_title')}</h1>
                <p className="text-slate-500 text-xs mt-1.5 font-medium">{t('comm_subtitle')}</p>
              </div>
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-[#007074] hover:bg-[#005C60] text-white font-extrabold px-5 py-3 rounded-xl text-sm shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all self-start sm:self-auto active:scale-95 flex items-center gap-2"
              >
                <PlusIcon /> {t('btn_new_topic')}
              </button>
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-col sm:flex-row gap-3 mb-5">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isEn ? 'Search discussions or authors...' : 'Cari topik diskusi atau penulis...'}
                className="flex-1 bg-white border border-slate-200 focus:border-[#007074] rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-700 outline-none shadow-sm"
              />
              <div className="flex bg-white border border-slate-200 rounded-xl p-1 shadow-sm self-start sm:self-auto">
                <button
                  onClick={() => setSortBy('popular')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${
                    sortBy === 'popular' ? 'bg-[#003B40] text-white' : 'text-slate-500'
                  }`}
                >
                  {isEn ? 'Top' : 'Populer'}
                </button>
                <button
                  onClick={() => setSortBy('latest')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-colors ${
                    sortBy === 'latest' ? 'bg-[#003B40] text-white' : 'text-slate-500'
                  }`}
                >
                  {isEn ? 'Latest' : 'Terbaru'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((category, index) => (
                <button
                  key={index}
                  onClick={() => setActiveFilterIndex(index)}
                  className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all duration-300 shadow-sm ${
                    activeFilterIndex === index
                      ? 'bg-[#003B40] text-white border-transparent'
                      : 'bg-white border border-slate-200 text-slate-500 hover:text-[#007074] hover:border-[#007074]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-5">
              {filteredPosts.length > 0 ? (
                filteredPosts.map((post) => {
                  const isUpvoted = upvotedPostIds.includes(post.id);
                  return (
                    <div
                      key={post.id}
                      onClick={() => {
                        incrementPostView(post.id);
                        setSelectedPostId(post.id);
                      }}
                      className="bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-100 hover:border-cyan-200 hover:shadow-lg transition-all duration-300 relative group cursor-pointer"
                    >
                      {post.isPinned && (
                        <div className="absolute top-0 right-6 bg-amber-400 text-white text-[9px] font-black px-2 py-1 rounded-b-md flex items-center gap-1 shadow-sm">
                          <PinIcon /> {t('pinned')}
                        </div>
                      )}

                      <div className="flex items-start gap-4">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleUpvotePost(post.id);
                          }}
                          className={`hidden sm:flex flex-col items-center rounded-xl p-2 border min-w-[48px] shrink-0 transition-colors ${
                            isUpvoted
                              ? 'bg-cyan-50 border-cyan-300 text-[#007074]'
                              : 'bg-slate-50 border-slate-100 text-slate-400 hover:bg-cyan-50/50 hover:text-[#007074]'
                          }`}
                        >
                          <UpvoteIcon />
                          <span className="font-extrabold text-xs mt-0.5">{post.upvotes}</span>
                        </button>

                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-2 mb-3">
                            <span className={`text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-md ${post.tagColor}`}>
                              {categories[post.categoryIndex]}
                            </span>
                            <span className="text-[11px] text-slate-400 font-bold">
                              {t('by')} <span className="text-slate-600">{post.author}</span> • {isEn ? post.timeEn : post.timeId}
                            </span>
                          </div>

                          <h3 className="font-extrabold text-slate-800 text-lg leading-snug mb-3 group-hover:text-[#007074] transition-colors pr-8">
                            {isEn ? post.titleEn : post.titleId}
                          </h3>

                          <p className="text-slate-500 text-sm leading-relaxed mb-5 line-clamp-2">
                            {isEn ? post.contentEn : post.contentId}
                          </p>

                          <div className="flex items-center gap-6 text-slate-400 text-xs font-extrabold">
                            <div className="flex items-center gap-1.5 group-hover:text-[#007074] transition-colors">
                              <MessageIcon /> {post.replies.length} {t('replies')}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <EyeIcon /> {post.views.toLocaleString()} {t('views')}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="bg-white rounded-[2rem] p-12 text-center border border-slate-100 flex flex-col items-center justify-center shadow-sm">
                  <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                    <MessageIcon />
                  </div>
                  <p className="text-slate-700 font-extrabold text-lg">{t('no_discussion')}</p>
                  <p className="text-slate-400 text-sm mt-1 font-medium">{t('be_the_first')}</p>
                </div>
              )}
            </div>
          </main>

          {/* RIGHT SIDEBAR */}
          <aside className="col-span-1 lg:col-span-3 flex flex-col gap-6">
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                  <span className="text-amber-500">
                    <TrophyIcon />
                  </span>{' '}
                  {t('top_contributors')}
                </h3>
              </div>

              <div className="flex flex-col gap-4">
                {topContributors.map((contrib, idx) => (
                  <div key={contrib.id} className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-slate-100 shrink-0">
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(contrib.name.replace(/\s+/g, ''))}`}
                          alt={contrib.name}
                        />
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-800 leading-none mb-1">{contrib.name}</h4>
                        <span className="text-[10px] font-bold text-slate-400">
                          {contrib.sub} • Lvl {contrib.level}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`text-xs font-black ${idx === 0 ? 'text-amber-500' : idx === 1 ? 'text-slate-400' : 'text-orange-600'}`}>
                        #{idx + 1}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{contrib.xp.toLocaleString()}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/rank" className="block text-center mt-6 text-xs font-extrabold text-[#007074] hover:text-[#005C60] hover:underline transition-colors">
                {t('view_leaderboard')}
              </Link>
            </div>

            <div className="bg-gradient-to-br from-[#003B40] via-[#005C60] to-[#007074] rounded-[2rem] p-6 shadow-xl shadow-teal-900/20 text-white text-left relative overflow-hidden border border-cyan-800">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400 opacity-20 blur-2xl rounded-full -mr-10 -mt-10" />

              <div className="relative z-10">
                <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-4 text-cyan-300">
                  <VoiceIcon />
                </div>
                <h3 className="font-extrabold text-base mb-2 leading-snug">{t('promo_title')}</h3>
                <p className="text-xs text-cyan-50/80 font-medium mb-6 leading-relaxed">{t('promo_desc')}</p>
                <button
                  type="button"
                  onClick={() => toggleEventReminder('sat-audio-live')}
                  className={`w-full font-extrabold py-3 rounded-xl shadow-md active:scale-95 transition-all text-xs ${
                    isSatReminded
                      ? 'bg-emerald-400 text-[#003B40]'
                      : 'bg-white text-[#003B40] hover:bg-cyan-50'
                  }`}
                >
                  {isSatReminded
                    ? isEn
                      ? '✓ Reminder Active!'
                      : '✓ Pengingat Aktif!'
                    : t('btn_remind')}
                </button>
              </div>
            </div>

            {/* Weekly Community Poll */}
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-extrabold text-slate-800 text-sm">
                  📊 {isEn ? 'Weekly Study Poll' : 'Polling Belajar Minggu Ini'}
                </h3>
                {!pollVoteOption && (
                  <span className="text-[10px] font-black bg-cyan-50 text-[#007074] px-2 py-0.5 rounded-full">
                    +10 XP
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-slate-500 mb-4">
                {isEn ? 'What is your main language focus this week?' : 'Fokus bahasa utama kamu minggu ini?'}
              </p>

              {(() => {
                const pollOptions = [
                  { id: 'daily', label: isEn ? 'Daily Speaking' : 'Percakapan Harian' },
                  { id: 'ielts', label: 'IELTS / TOEFL Prep' },
                  { id: 'japanese', label: isEn ? 'Japanese JLPT' : 'Bahasa Jepang JLPT' },
                  { id: 'business', label: 'Business English' },
                ];
                const totalVotes = Math.max(
                  1,
                  pollOptions.reduce((sum, opt) => sum + (pollCounts[opt.id] ?? 0), 0)
                );

                return (
                  <div className="space-y-2.5">
                    {pollOptions.map((opt) => {
                      const votes = pollCounts[opt.id] ?? 0;
                      const pct = Math.round((votes / totalVotes) * 100);
                      const isMine = pollVoteOption === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => voteCommunityPoll(opt.id)}
                          className={`w-full text-left p-2.5 rounded-xl border transition-all relative overflow-hidden ${
                            isMine
                              ? 'border-[#007074] bg-cyan-50/70'
                              : 'border-slate-100 bg-slate-50/70 hover:border-cyan-200'
                          }`}
                        >
                          {pollVoteOption && (
                            <div
                              className={`absolute inset-y-0 left-0 transition-all duration-500 ${
                                isMine ? 'bg-cyan-200/60' : 'bg-slate-200/50'
                              }`}
                              style={{ width: `${pct}%` }}
                            />
                          )}
                          <div className="relative z-10 flex items-center justify-between text-xs font-extrabold text-slate-700">
                            <span>
                              {isMine && '✓ '}
                              {opt.label}
                            </span>
                            {pollVoteOption && <span className="text-[#007074]">{pct}%</span>}
                          </div>
                        </button>
                      );
                    })}
                    <p className="text-[10px] font-bold text-slate-400 text-right pt-1">
                      {totalVotes} {isEn ? 'total votes' : 'suara masuk'}
                    </p>
                  </div>
                );
              })()}
            </div>
          </aside>
        </div>
      </div>

      {/* CREATE NEW TOPIC MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <form onSubmit={handleCreateTopic} className="bg-white w-full max-w-lg rounded-[2rem] p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-extrabold text-slate-800">{t('modal_new_topic')}</h2>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 transition-colors"
              >
                <span className="text-xl font-bold">✕</span>
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-2 uppercase tracking-wide">{t('label_title')}</label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder={t('placeholder_title')}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007074] focus:ring-2 focus:ring-cyan-100 outline-none transition-all placeholder:text-slate-300 font-medium text-slate-700 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-500 mb-2 uppercase tracking-wide">{t('label_category')}</label>
                <select
                  value={newCategoryIndex}
                  onChange={(e) => setNewCategoryIndex(e.target.value)}
                  className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-[#007074] outline-none bg-slate-50 font-medium text-slate-700 text-sm"
                >
                  <option value="1">{categories[1]}</option>
                  <option value="2">{categories[2]}</option>
                  <option value="3">{categories[3]}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-2 uppercase tracking-wide">{t('label_message')}</label>
                <textarea
                  rows={4}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder={t('placeholder_message')}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007074] focus:ring-2 focus:ring-cyan-100 outline-none transition-all resize-none placeholder:text-slate-300 font-medium text-slate-700 text-sm"
                />
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-3 font-extrabold text-slate-500 hover:bg-slate-100 rounded-xl transition-colors text-sm"
              >
                {t('btn_cancel')}
              </button>
              <button
                type="submit"
                className="px-6 py-3 font-extrabold text-white bg-[#007074] hover:bg-[#005C60] rounded-xl transition-all shadow-md text-sm"
              >
                {t('btn_submit')} (+25 XP)
              </button>
            </div>
          </form>
        </div>
      )}

      {/* POST DETAIL & REPLIES MODAL */}
      {selectedPost && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className="bg-[#F8FAFC] w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] shadow-2xl relative flex flex-col">
            <div className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-slate-100 p-6 z-10 flex justify-between items-start shrink-0">
              <div className="pr-8">
                <span className={`text-[9px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-md mb-3 inline-block ${selectedPost.tagColor}`}>
                  {categories[selectedPost.categoryIndex]}
                </span>
                <h2 className="text-xl font-extrabold text-slate-800 leading-snug">
                  {isEn ? selectedPost.titleEn : selectedPost.titleId}
                </h2>
              </div>
              <button
                onClick={() => setSelectedPostId(null)}
                className="w-10 h-10 flex shrink-0 items-center justify-center rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 bg-white shrink-0">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-full bg-slate-100 overflow-hidden border border-slate-200 shrink-0">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(selectedPost.author.replace(/\s+/g, ''))}`}
                    alt="avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-800 text-sm">{selectedPost.author}</h4>
                  <span className="text-xs font-bold text-slate-400">
                    {isEn ? selectedPost.timeEn : selectedPost.timeId}
                  </span>
                </div>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-wrap">
                {isEn ? selectedPost.contentEn : selectedPost.contentId}
              </p>

              <div className="mt-8 flex gap-3 pt-6 border-t border-slate-50">
                <button
                  type="button"
                  onClick={() => toggleUpvotePost(selectedPost.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-xs transition-all border ${
                    upvotedPostIds.includes(selectedPost.id)
                      ? 'bg-cyan-50 text-[#007074] border-cyan-200'
                      : 'bg-slate-50 hover:bg-cyan-50 text-slate-500 border-slate-100'
                  }`}
                >
                  <UpvoteIcon /> {t('btn_upvote')} ({selectedPost.upvotes})
                </button>
              </div>
            </div>

            <div className="p-6 shrink-0">
              <h3 className="font-extrabold text-slate-800 text-sm mb-6 flex items-center gap-2">
                <MessageIcon /> {t('latest_replies')}
                <span className="text-[10px] font-bold text-[#007074] bg-cyan-100 px-2 py-0.5 rounded-full ml-1">
                  {selectedPost.replies.length}
                </span>
              </h3>

              <div className="flex flex-col gap-4">
                {selectedPost.replies.length === 0 ? (
                  <p className="text-xs text-slate-400 font-semibold italic">
                    {isEn ? 'No replies yet. Be the first to respond!' : 'Belum ada balasan. Jadilah yang pertama membalas!'}
                  </p>
                ) : (
                  selectedPost.replies.map((rep) => {
                    const isHelpful = helpfulReplyIds.includes(rep.id);
                    return (
                      <div key={rep.id} className="flex gap-4">
                        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-1 border border-slate-200">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(rep.avatarSeed)}`} alt={rep.author} />
                        </div>
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-slate-100 flex-1">
                          <div className="flex justify-between items-center mb-2">
                            <h5 className="font-extrabold text-xs text-slate-800">{rep.author}</h5>
                            <span className="text-[10px] font-bold text-slate-400">
                              {isEn ? rep.timeEn : rep.timeId}
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed font-medium mb-2.5">
                            {isEn ? rep.contentEn : rep.contentId}
                          </p>
                          <button
                            type="button"
                            onClick={() => toggleReplyHelpful(rep.id)}
                            className={`text-[11px] font-extrabold px-2.5 py-1 rounded-lg border transition-colors ${
                              isHelpful
                                ? 'bg-cyan-50 text-[#007074] border-cyan-200'
                                : 'bg-slate-50 text-slate-400 border-slate-100 hover:text-slate-600'
                            }`}
                          >
                            👍 {isHelpful ? (isEn ? 'Helpful (1)' : 'Membantu (1)') : isEn ? 'Helpful' : 'Membantu'}
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <form onSubmit={handleReplySubmit} className="mt-8 relative">
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={t('placeholder_reply')}
                  className="w-full pl-5 pr-24 py-4 rounded-xl border border-slate-200 focus:border-[#007074] focus:ring-2 focus:ring-cyan-100 outline-none transition-all shadow-sm text-sm font-medium text-slate-700 bg-white"
                />
                <button
                  type="submit"
                  disabled={!replyText.trim()}
                  className="absolute right-2 top-2 bottom-2 px-4 bg-[#007074] hover:bg-[#005C60] disabled:bg-slate-200 text-white font-extrabold text-xs rounded-lg transition-colors shadow-sm"
                >
                  {isEn ? 'Reply' : 'Kirim'}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* INTERACTIVE VOICE LOUNGE MODAL */}
      {activeVoiceRoom && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[120] flex items-center justify-center p-4">
          <div className="bg-[#003B40] text-white w-full max-w-md rounded-[2rem] p-8 shadow-2xl border border-cyan-500/30 relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-300 flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  LIVE VOICE LOUNGE
                </span>
                <h3 className="text-xl font-extrabold">{activeVoiceRoom.title}</h3>
              </div>
              <button
                onClick={() => setActiveVoiceRoom(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white font-bold"
              >
                ✕
              </button>
            </div>

            <div className="bg-white/10 rounded-2xl p-4 mb-6 border border-white/10">
              <p className="text-[10px] font-black uppercase tracking-widest text-cyan-300 mb-1">
                {isEn ? 'Icebreaker Prompt' : 'Topik Obrolan'}
              </p>
              <p className="text-sm font-semibold text-white">
                {isEn ? activeVoiceRoom.topicPromptEn : activeVoiceRoom.topicPromptId}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {activeVoiceRoom.members.map((m) => (
                <div key={m.name} className="bg-white/5 border border-white/10 rounded-2xl p-3 flex items-center gap-3">
                  <img
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${m.seed}`}
                    alt={m.name}
                    className={`w-10 h-10 rounded-full border-2 ${m.speaking ? 'border-emerald-400 animate-pulse' : 'border-white/20'}`}
                  />
                  <div>
                    <p className="text-xs font-extrabold">{m.name}</p>
                    <p className="text-[10px] text-cyan-200/80">{m.speaking ? 'Speaking...' : 'Listening'}</p>
                  </div>
                </div>
              ))}
              <div className="bg-cyan-500/20 border border-cyan-300/40 rounded-2xl p-3 flex items-center gap-3">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className={`w-10 h-10 rounded-full border-2 ${isMicOn ? 'border-emerald-400 animate-pulse' : 'border-cyan-200'}`}
                />
                <div>
                  <p className="text-xs font-extrabold">{user.name}</p>
                  <p className="text-[10px] text-emerald-300">
                    {isMicOn ? 'Mic Active 🎙️' : isHandRaised ? 'Hand Raised ✋' : 'Muted'}
                  </p>
                </div>
              </div>
            </div>

            {reactionBanner && (
              <p className="text-center text-xs font-bold text-amber-300 mb-4">{reactionBanner}</p>
            )}

            <div className="flex items-center justify-between gap-2">
              <button
                onClick={() => setIsMicOn((m) => !m)}
                className={`flex-1 py-3 rounded-xl font-extrabold text-xs transition-all ${
                  isMicOn ? 'bg-emerald-500 text-[#003B40]' : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {isMicOn ? '🎙️ Mute Mic' : '🔇 Unmute Mic'}
              </button>
              <button
                onClick={() => setIsHandRaised((h) => !h)}
                className={`px-4 py-3 rounded-xl font-extrabold text-xs transition-all ${
                  isHandRaised ? 'bg-amber-400 text-[#003B40]' : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                ✋
              </button>
              {['👏', '🔥', '💡'].map((emoji) => (
                <button
                  key={emoji}
                  onClick={() => triggerReaction(emoji)}
                  className="px-3 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-sm"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityPage;
