import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useHLE } from '../context/hleContextDef';
import CertificateModal from '../component/CertificateModal';
import {
  courseCategories,
  coursesCatalog,
  placementQuestions,
  evaluatePlacementLevel,
} from '../data/coursesData';
import { playErrorTone } from '../utils/soundEffects';
import type { CourseItem, TargetLanguage } from '../types/hle';

const ITEMS_PER_PAGE = 5;

const LANGUAGE_FILTERS: { id: 'All' | CourseItem['language']; labelId: string; labelEn: string }[] = [
  { id: 'All', labelId: 'Semua Bahasa', labelEn: 'All Languages' },
  { id: 'English', labelId: 'Bahasa Inggris', labelEn: 'English' },
  { id: 'Japanese', labelId: 'Bahasa Jepang', labelEn: 'Japanese' },
  { id: 'Korean', labelId: 'Bahasa Korea', labelEn: 'Korean' },
  { id: 'Mandarin', labelId: 'Bahasa Mandarin', labelEn: 'Mandarin' },
  { id: 'French', labelId: 'Bahasa Prancis', labelEn: 'French' },
];

function mapCourseLangToTutorLang(lang: CourseItem['language']): TargetLanguage {
  if (lang === 'Japanese') return 'ja';
  if (lang === 'Korean') return 'ko';
  return 'en';
}

function speakCoursePhrase(phrase: string, lang: CourseItem['language']) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utt = new SpeechSynthesisUtterance(phrase);
  utt.lang =
    lang === 'Japanese'
      ? 'ja-JP'
      : lang === 'Korean'
        ? 'ko-KR'
        : lang === 'Mandarin'
          ? 'zh-CN'
          : lang === 'French'
            ? 'fr-FR'
            : 'en-US';
  utt.rate = 0.9;
  window.speechSynthesis.speak(utt);
}

const CoursesPage: React.FC = () => {
  const { i18n } = useTranslation();
  const isEn = i18n.language === 'en';
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const {
    user,
    soundEnabled,
    enrolledCourseIds,
    bookmarkedCourseIds,
    completedCourseLessons,
    courseReviews,
    placementResult,
    toggleCourseBookmark,
    enrollCourse,
    completeCourseLesson,
    submitCourseRequest,
    submitCourseReview,
    savePlacementResult,
    showToast,
  } = useHLE();

  // Filters, View Mode, Sort & Pagination
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState<'all' | 'enrolled' | 'saved'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'rating' | 'price'>('default');
  const [selectedLevels, setSelectedLevels] = useState<CourseItem['level'][]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState<'All' | CourseItem['language']>('All');
  const [currentPage, setCurrentPage] = useState(1);

  // Course Review form state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  // Modals & Interactive Lesson Player
  const courseParamId = Number(searchParams.get('course') ?? 0);
  const selectedCourse = useMemo(
    () => coursesCatalog.find((c) => c.id === courseParamId) ?? null,
    [courseParamId]
  );
  const [activeWeekCode, setActiveWeekCode] = useState<string | null>('01');
  const [lessonQuizPick, setLessonQuizPick] = useState<number | null>(null);
  const [certificateCourse, setCertificateCourse] = useState<CourseItem | null>(null);

  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [reqLanguage, setReqLanguage] = useState('Bahasa Jerman');
  const [reqTopic, setReqTopic] = useState('');
  const [reqLevel, setReqLevel] = useState('Pemula (A1-A2)');

  // Placement Test Modal State
  const [isPlacementOpen, setIsPlacementOpen] = useState(false);
  const [placementStep, setPlacementStep] = useState(0);
  const [placementScore, setPlacementScore] = useState(0);
  const [placementDone, setPlacementDone] = useState(false);

  const toggleLevel = (lvl: CourseItem['level']) => {
    setSelectedLevels((prev) =>
      prev.includes(lvl) ? prev.filter((item) => item !== lvl) : [...prev, lvl]
    );
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setViewMode('all');
    setSortBy('default');
    setSelectedLevels([]);
    setSelectedLanguage('All');
    setCurrentPage(1);
  };

  const filteredCourses = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = coursesCatalog.filter((course) => {
      const matchesView =
        viewMode === 'all'
          ? true
          : viewMode === 'enrolled'
            ? enrolledCourseIds.includes(course.id)
            : bookmarkedCourseIds.includes(course.id);
      const matchesCat = activeCategory === 'all' || course.category === activeCategory;
      const matchesLevel = selectedLevels.length === 0 || selectedLevels.includes(course.level);
      const matchesLang = selectedLanguage === 'All' || course.language === selectedLanguage;
      const matchesSearch =
        !q ||
        course.titleId.toLowerCase().includes(q) ||
        course.titleEn.toLowerCase().includes(q) ||
        course.instructor.toLowerCase().includes(q) ||
        course.language.toLowerCase().includes(q) ||
        course.descriptionId.toLowerCase().includes(q) ||
        course.descriptionEn.toLowerCase().includes(q);
      return matchesView && matchesCat && matchesLevel && matchesLang && matchesSearch;
    });

    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    if (sortBy === 'price') {
      return [...list].sort((a, b) => a.priceNumeric - b.priceNumeric);
    }
    return list;
  }, [searchQuery, viewMode, enrolledCourseIds, bookmarkedCourseIds, activeCategory, selectedLevels, selectedLanguage, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCourses = filteredCourses.slice(
    (safePage - 1) * ITEMS_PER_PAGE,
    safePage * ITEMS_PER_PAGE
  );

  const handleOpenCourseModal = (course: CourseItem) => {
    setSearchParams({ course: String(course.id) }, { replace: true });
    setActiveWeekCode(enrolledCourseIds.includes(course.id) ? course.syllabus[0]?.week ?? null : null);
    setLessonQuizPick(null);
  };

  const handleCloseCourseModal = () => {
    setSearchParams({}, { replace: true });
    setLessonQuizPick(null);
  };

  const handleOpenPlacement = () => {
    setPlacementStep(0);
    setPlacementScore(0);
    setPlacementDone(false);
    setIsPlacementOpen(true);
  };

  const handlePlacementAnswer = (optionIdx: number) => {
    const q = placementQuestions[placementStep];
    const earned = optionIdx === q.correctIndex ? q.weight : 0;
    const nextScore = placementScore + earned;

    if (placementStep + 1 < placementQuestions.length) {
      setPlacementScore(nextScore);
      setPlacementStep((s) => s + 1);
    } else {
      const maxScore = placementQuestions.reduce((acc, item) => acc + item.weight, 0);
      const { level, recommendedDifficulty } = evaluatePlacementLevel(nextScore, maxScore);
      setPlacementScore(nextScore);
      setPlacementDone(true);
      savePlacementResult(level, nextScore, maxScore, recommendedDifficulty);
    }
  };

  const handleApplyRecommendedFilter = () => {
    if (placementResult) {
      const rec = placementResult.recommendedCategory as CourseItem['level'];
      setSelectedLevels([rec]);
      setCurrentPage(1);
    }
    setIsPlacementOpen(false);
  };

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reqTopic.trim()) return;
    submitCourseRequest(reqLanguage, reqTopic.trim(), reqLevel);
    setReqTopic('');
    setIsRequestModalOpen(false);
  };

  const selectedCourseEnrolled = selectedCourse ? enrolledCourseIds.includes(selectedCourse.id) : false;
  const selectedCourseDoneWeeks = selectedCourse ? completedCourseLessons[selectedCourse.id] ?? [] : [];
  const selectedCourseProgressPct = selectedCourse
    ? Math.round((selectedCourseDoneWeeks.length / Math.max(1, selectedCourse.syllabus.length)) * 100)
    : 0;
  const activeLesson = selectedCourse?.syllabus.find((s) => s.week === activeWeekCode) ?? null;

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-20 pb-20 md:pb-12 font-sans selection:bg-cyan-200 selection:text-cyan-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
        {/* HERO BANNER */}
        <div className="bg-gradient-to-r from-[#007074] to-[#005C60] rounded-[2rem] p-8 md:p-12 mb-10 text-white relative overflow-hidden shadow-xl shadow-teal-900/10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-400 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-orange-400 rounded-full blur-3xl opacity-20 translate-y-1/2" />

          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl md:text-5xl font-extrabold mb-4 leading-tight drop-shadow-md">
              {isEn ? 'Master a New Language Today' : 'Kuasai Bahasa Baru Hari Ini'}
            </h1>
            <p className="text-cyan-50 mb-8 font-medium text-sm md:text-base opacity-90 leading-relaxed">
              {isEn
                ? 'Join global learners in interactive courses with playable lessons, audio drills, and official completion certificates.'
                : 'Bergabunglah dengan pelajar global. Ikuti kursus interaktif lengkap dengan modul pelajaran, pelafalan audio, dan sertifikat kelulusan.'}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setCurrentPage(1);
              }}
              className="flex items-center bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2.5 w-full max-w-xl shadow-lg transition-all focus-within:bg-white/20"
            >
              <div className="pl-3 pr-2 text-white">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder={isEn ? 'What would you like to learn?' : 'Apa yang ingin Anda pelajari?'}
                className="w-full bg-transparent border-none text-white placeholder-white/80 outline-none px-2 text-sm font-medium"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-white/70 hover:text-white px-2 text-xs font-bold"
                >
                  ✕
                </button>
              )}
              <button
                type="submit"
                className="bg-orange-400 hover:bg-orange-500 text-white font-extrabold py-3 px-6 rounded-xl text-sm transition-transform active:scale-95 shadow-md ml-1 whitespace-nowrap"
              >
                {isEn ? 'Search' : 'Cari Kursus'}
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT SIDEBAR FILTERS */}
          <aside className="w-full lg:w-64 flex-shrink-0 flex flex-col gap-6">
            <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-slate-100">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4 flex items-center gap-2">
                <span className="text-cyan-500">📊</span> {isEn ? 'Difficulty Level' : 'Tingkat Kesulitan'}
              </h3>
              <div className="flex flex-col gap-3">
                {(
                  [
                    { id: 'beginner', labelId: 'Pemula (A1-A2)', labelEn: 'Beginner (A1-A2)' },
                    { id: 'intermediate', labelId: 'Menengah (B1-B2)', labelEn: 'Intermediate (B1-B2)' },
                    { id: 'advanced', labelId: 'Mahir (C1-C2)', labelEn: 'Advanced (C1-C2)' },
                  ] as const
                ).map((lvl) => (
                  <label key={lvl.id} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={selectedLevels.includes(lvl.id)}
                      onChange={() => toggleLevel(lvl.id)}
                      className="w-4 h-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500 cursor-pointer"
                    />
                    <span className="text-sm font-bold text-slate-600 group-hover:text-[#007074] transition-colors">
                      {isEn ? lvl.labelEn : lvl.labelId}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white p-6 rounded-[1.5rem] shadow-sm border border-slate-100">
              <h3 className="font-extrabold text-slate-800 text-lg mb-4 flex items-center gap-2">
                <span className="text-orange-400">🌍</span> {isEn ? 'Language' : 'Pilih Bahasa'}
              </h3>
              <div className="flex flex-col gap-3">
                {LANGUAGE_FILTERS.map((lang) => (
                  <label key={lang.id} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="radio"
                      name="language"
                      checked={selectedLanguage === lang.id}
                      onChange={() => {
                        setSelectedLanguage(lang.id);
                        setCurrentPage(1);
                      }}
                      className="w-4 h-4 border-slate-300 text-cyan-600 focus:ring-cyan-500 cursor-pointer"
                    />
                    <span className="text-sm font-bold text-slate-600 group-hover:text-[#007074] transition-colors">
                      {isEn ? lang.labelEn : lang.labelId}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-b from-slate-50 to-slate-100 rounded-[1.5rem] p-6 border border-slate-200 text-center shadow-inner relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-200 rounded-full blur-xl opacity-20 -mr-10 -mt-10 group-hover:opacity-50 transition-opacity" />
              <h4 className="font-extrabold text-slate-800 text-sm mb-2 relative z-10">
                {isEn ? 'Not Sure Where to Start?' : 'Bingung Mulai Dari Mana?'}
              </h4>
              <p className="text-xs text-slate-500 mb-4 font-medium leading-relaxed relative z-10">
                {placementResult
                  ? isEn
                    ? `Latest CEFR Level: ${placementResult.level} (${placementResult.score}/${placementResult.total} pts)`
                    : `Level CEFR Terakhir: ${placementResult.level} (${placementResult.score}/${placementResult.total} poin)`
                  : isEn
                    ? 'Take our quick 5-question CEFR placement test to get matched (+50 XP).'
                    : 'Ikuti tes penempatan 5 soal untuk mengetahui level CEFR Anda (+50 XP).'}
              </p>
              <button
                onClick={handleOpenPlacement}
                className="w-full bg-white text-[#007074] border border-slate-200 font-extrabold py-3 rounded-xl text-xs hover:bg-cyan-50 hover:border-cyan-200 transition-all shadow-sm active:scale-95 relative z-10"
              >
                {placementResult
                  ? isEn
                    ? 'Retake Placement Test'
                    : 'Ulangi Tes Penempatan'
                  : isEn
                    ? 'Start Free Test'
                    : 'Mulai Tes Gratis'}
              </button>
            </div>
          </aside>

          {/* MAIN COURSE GRID */}
          <main className="flex-1">
            {/* View Switcher (All / My Courses / Saved) & Sort */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 bg-white p-2.5 rounded-2xl border border-slate-100 shadow-sm">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'all', labelId: 'Semua Kursus', labelEn: 'All Courses', count: coursesCatalog.length },
                    { id: 'enrolled', labelId: 'Kursus Saya', labelEn: 'My Courses', count: enrolledCourseIds.length },
                    { id: 'saved', labelId: 'Disimpan', labelEn: 'Saved', count: bookmarkedCourseIds.length },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setViewMode(tab.id);
                      setCurrentPage(1);
                    }}
                    className={`px-3.5 py-2 rounded-xl text-xs font-extrabold transition-colors flex items-center gap-1.5 ${
                      viewMode === tab.id ? 'bg-[#003B40] text-white' : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <span>{isEn ? tab.labelEn : tab.labelId}</span>
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${viewMode === tab.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'}`}>
                      {tab.count}
                    </span>
                  </button>
                ))}
              </div>

              <select
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as 'default' | 'rating' | 'price');
                  setCurrentPage(1);
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-extrabold text-slate-700 outline-none cursor-pointer"
              >
                <option value="default">{isEn ? 'Sort: Featured' : 'Urutkan: Rekomendasi'}</option>
                <option value="rating">{isEn ? 'Sort: Highest Rated' : 'Urutkan: Rating Tertinggi'}</option>
                <option value="price">{isEn ? 'Sort: Free / Lowest Fee' : 'Urutkan: Gratis & Termurah'}</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap gap-2">
                {courseCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2.5 rounded-full text-xs font-extrabold transition-all duration-300 shadow-sm ${
                      activeCategory === cat.id
                        ? 'bg-[#007074] text-white border-transparent scale-105 shadow-md shadow-teal-900/20'
                        : 'bg-white border border-slate-200 text-slate-500 hover:text-[#007074] hover:bg-cyan-50 hover:border-cyan-100'
                    }`}
                  >
                    {isEn ? cat.labelEn : cat.labelId}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-extrabold text-slate-400">
                  {filteredCourses.length} {isEn ? 'courses found' : 'kursus ditemukan'}
                </span>
                {(searchQuery || viewMode !== 'all' || sortBy !== 'default' || activeCategory !== 'all' || selectedLevels.length > 0 || selectedLanguage !== 'All') && (
                  <button onClick={resetFilters} className="text-xs font-extrabold text-rose-500 hover:underline">
                    {isEn ? 'Reset' : 'Reset Filter'}
                  </button>
                )}
              </div>
            </div>

            {paginatedCourses.length === 0 ? (
              <div className="bg-white rounded-[2rem] p-12 text-center border border-slate-100 shadow-sm">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-extrabold text-slate-800 mb-2">
                  {isEn ? 'No matching courses found' : 'Tidak ada kursus yang cocok'}
                </h3>
                <p className="text-sm text-slate-500 mb-6">
                  {isEn
                    ? 'Try clearing some filters or request a custom language topic below.'
                    : 'Coba reset filter pencarian atau ajukan topik kursus baru.'}
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 rounded-xl bg-[#007074] text-white font-extrabold text-sm hover:bg-[#005C60] transition-colors"
                >
                  {isEn ? 'Show All Courses' : 'Tampilkan Semua Kursus'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedCourses.map((course) => {
                  const isEnrolled = enrolledCourseIds.includes(course.id);
                  const isBookmarked = bookmarkedCourseIds.includes(course.id);
                  const title = isEn ? course.titleEn : course.titleId;
                  const badgeText = isEn ? course.badgeEn : course.badgeId;
                  const doneWeeks = completedCourseLessons[course.id] ?? [];
                  const pct = Math.round((doneWeeks.length / Math.max(1, course.syllabus.length)) * 100);

                  return (
                    <div
                      key={course.id}
                      onClick={() => handleOpenCourseModal(course)}
                      className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col cursor-pointer"
                    >
                      <div className="relative h-44 overflow-hidden bg-slate-200">
                        <img
                          src={course.image}
                          alt={title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                        {badgeText && (
                          <span className={`absolute top-4 left-4 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider shadow-sm z-10 ${course.badgeColor}`}>
                            {badgeText}
                          </span>
                        )}

                        {isEnrolled && (
                          <span className="absolute top-4 right-4 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase bg-emerald-500 text-white shadow-sm z-10">
                            {pct === 100 ? '🎓 100%' : `✓ ${pct}%`}
                          </span>
                        )}
                      </div>

                      <div className="p-5 flex flex-col flex-1 relative bg-white">
                        <div className="flex items-center gap-2 mb-2 text-[10px] font-black uppercase tracking-wider text-slate-400">
                          <span className="text-[#007074]">{course.language}</span>
                          <span>•</span>
                          <span>
                            {course.lessonsCount} {isEn ? 'Lessons' : 'Modul'}
                          </span>
                        </div>
                        <h3 className="font-extrabold text-slate-800 text-sm leading-relaxed mb-2 line-clamp-2 group-hover:text-[#007074] transition-colors">
                          {title}
                        </h3>
                        <p className="text-xs font-bold text-slate-400 mb-3 flex items-center gap-1.5">
                          <span className="text-slate-300">👤</span> {course.instructor}
                        </p>

                        {isEnrolled ? (
                          <div className="mb-4">
                            <div className="flex justify-between text-[10px] font-extrabold text-slate-500 mb-1">
                              <span>{isEn ? 'Course Progress' : 'Progres Belajar'}</span>
                              <span className="text-emerald-600">{doneWeeks.length}/{course.syllabus.length}</span>
                            </div>
                            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full bg-emerald-500 transition-all" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1 mb-5">
                            <div className="flex text-amber-400 text-[10px]">★★★★★</div>
                            <span className="text-xs font-black text-slate-700 ml-1">{course.rating}</span>
                            <span className="text-[10px] text-slate-400 font-bold">
                              ({course.reviewsCount} {isEn ? 'students' : 'siswa'})
                            </span>
                          </div>
                        )}

                        <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100 border-dashed">
                          <span className={`font-black text-lg tracking-tight ${course.priceNumeric === 0 ? 'text-amber-500' : 'text-[#007074]'}`}>
                            {course.priceNumeric === 0 && isEn ? 'Free' : course.price}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleCourseBookmark(course.id);
                            }}
                            title={isEn ? 'Save to wishlist' : 'Simpan kursus'}
                            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm ${
                              isBookmarked
                                ? 'bg-orange-400 text-white'
                                : 'bg-slate-50 text-slate-400 hover:bg-orange-400 hover:text-white'
                            }`}
                          >
                            <svg viewBox="0 0 24 24" fill={isBookmarked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}

                {/* Request New Course Card */}
                <div
                  onClick={() => setIsRequestModalOpen(true)}
                  className="bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-3xl p-6 shadow-md flex flex-col items-center justify-center text-center relative overflow-hidden group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border border-indigo-400/30"
                >
                  <div className="relative z-10 w-full">
                    <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mb-5 mx-auto text-white shadow-inner">
                      <span className="text-2xl drop-shadow-md">💡</span>
                    </div>
                    <h3 className="font-extrabold text-white text-lg mb-2">
                      {isEn ? "Can't find what you need?" : 'Tidak menemukan yang dicari?'}
                    </h3>
                    <p className="text-indigo-100 text-xs font-medium leading-relaxed mb-6 px-2">
                      {isEn
                        ? 'Request a specific language or topic directly to our global instructors.'
                        : 'Ajukan bahasa atau topik spesifik yang Anda butuhkan kepada instruktur global kami.'}
                    </p>
                    <button
                      type="button"
                      className="w-full bg-white text-indigo-700 font-extrabold py-3.5 rounded-xl text-sm hover:bg-indigo-50 transition-colors shadow-lg active:scale-95"
                    >
                      {isEn ? 'Request New Course' : 'Ajukan Kursus Baru'}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-12">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 bg-white hover:bg-slate-50 disabled:opacity-40 transition-colors font-bold shadow-sm border border-slate-200"
                >
                  ‹
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors font-extrabold shadow-sm border ${
                      safePage === pageNum
                        ? 'text-white bg-[#007074] border-[#007074] shadow-md'
                        : 'text-slate-500 bg-white border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage === totalPages}
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-500 bg-white hover:bg-slate-50 disabled:opacity-40 transition-colors font-bold shadow-sm border border-slate-200"
                >
                  ›
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* COURSE DETAIL & INTERACTIVE LESSON PLAYER MODAL */}
      {selectedCourse && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-3xl rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]">
            <div className="w-full md:w-1/3 h-44 md:h-auto relative shrink-0">
              <img
                src={selectedCourse.image}
                alt={isEn ? selectedCourse.titleEn : selectedCourse.titleId}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-900/75 to-transparent" />
              <button
                onClick={handleCloseCourseModal}
                className="absolute top-4 left-4 w-9 h-9 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md hover:bg-white/20 text-white transition-colors border border-white/20"
              >
                ✕
              </button>
            </div>

            <div className="w-full md:w-2/3 p-6 md:p-8 overflow-y-auto flex flex-col">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {(isEn ? selectedCourse.badgeEn : selectedCourse.badgeId) && (
                  <span className={`px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider ${selectedCourse.badgeColor}`}>
                    {isEn ? selectedCourse.badgeEn : selectedCourse.badgeId}
                  </span>
                )}
                <span className="px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-600">
                  {selectedCourse.duration} • {selectedCourse.lessonsCount} {isEn ? 'Lessons' : 'Modul'}
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-slate-800 leading-snug mb-1.5">
                {isEn ? selectedCourse.titleEn : selectedCourse.titleId}
              </h2>
              <p className="text-sm font-bold text-[#007074] mb-4 border-b border-slate-100 pb-3">
                👨‍🏫 {isEn ? 'Instructor:' : 'Instruktur:'} <span className="text-slate-600">{selectedCourse.instructor}</span>
              </p>

              <p className="text-slate-500 text-sm leading-relaxed mb-5">
                {isEn ? selectedCourse.descriptionEn : selectedCourse.descriptionId}
              </p>

              {/* Progress bar when enrolled */}
              {selectedCourseEnrolled && (
                <div className="mb-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl p-3.5">
                  <div className="flex justify-between items-center text-xs font-extrabold text-emerald-800 mb-1.5">
                    <span>
                      {isEn ? 'Interactive Classroom Progress' : 'Progres Kelas Interaktif'}
                    </span>
                    <span>{selectedCourseProgressPct}%</span>
                  </div>
                  <div className="w-full h-2 bg-emerald-200/70 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${selectedCourseProgressPct}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Interactive Syllabus */}
              <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-2.5">
                {selectedCourseEnrolled
                  ? isEn
                    ? 'Select a Week to Learn (+25 XP each)'
                    : 'Pilih Minggu untuk Belajar (+25 XP/modul)'
                  : isEn
                    ? 'Curriculum Preview'
                    : 'Pratinjau Silabus'}
              </h4>
              <div className="space-y-2 mb-5">
                {selectedCourse.syllabus.map((item) => {
                  const isDone = selectedCourseDoneWeeks.includes(item.week);
                  const isActive = activeWeekCode === item.week;
                  return (
                    <button
                      key={item.week}
                      type="button"
                      disabled={!selectedCourseEnrolled}
                      onClick={() => {
                        setActiveWeekCode(isActive ? null : item.week);
                        setLessonQuizPick(null);
                      }}
                      className={`w-full text-left flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-all ${
                        isActive
                          ? 'bg-cyan-50 border-[#007074]'
                          : selectedCourseEnrolled
                            ? 'bg-slate-50 hover:bg-cyan-50/50 border-slate-200 cursor-pointer'
                            : 'bg-slate-50 border-slate-100 opacity-90'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-md shrink-0 ${isDone ? 'bg-emerald-500 text-white' : 'bg-cyan-100 text-[#007074]'}`}>
                          {isDone ? '✓' : `W${item.week}`}
                        </span>
                        <span className="text-xs font-bold text-slate-700 truncate">
                          {isEn ? item.topicEn : item.topicId}
                        </span>
                      </div>
                      {selectedCourseEnrolled && (
                        <span className="text-[10px] font-extrabold text-[#007074] shrink-0">
                          {isActive ? '▲' : isDone ? (isEn ? 'Review' : 'Ulas') : isEn ? 'Start' : 'Buka'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Mini-Lesson Classroom Box */}
              {selectedCourseEnrolled && activeLesson && (
                <div className="mb-6 bg-slate-50 rounded-2xl p-4 border border-cyan-200 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-cyan-700">
                        {isEn ? `Week ${activeLesson.week} Key Phrase` : `Frasa Kunci Minggu ${activeLesson.week}`}
                      </span>
                      <p className="text-sm font-extrabold text-[#003B40] mt-0.5">{activeLesson.keyPhrase}</p>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">
                        {isEn ? activeLesson.phraseMeaningEn : activeLesson.phraseMeaningId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakCoursePhrase(activeLesson.keyPhrase, selectedCourse.language)}
                      className="shrink-0 px-3 py-1.5 rounded-xl bg-white border border-cyan-200 text-[#007074] text-xs font-extrabold hover:bg-cyan-100"
                    >
                      🔊 {isEn ? 'Listen' : 'Dengar'}
                    </button>
                  </div>

                  <p className="text-xs bg-white p-2.5 rounded-xl border border-slate-100 text-slate-600 font-medium">
                    💡 {isEn ? activeLesson.tipEn : activeLesson.tipId}
                  </p>

                  <div className="pt-2 border-t border-slate-200/70">
                    <p className="text-xs font-extrabold text-slate-700 mb-2">
                      {isEn ? activeLesson.quiz.questionEn : activeLesson.quiz.questionId}
                    </p>
                    <div className="space-y-1.5">
                      {activeLesson.quiz.options.map((opt, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setLessonQuizPick(idx);
                            if (idx === activeLesson.quiz.correctIndex) {
                              completeCourseLesson(
                                selectedCourse.id,
                                activeLesson.week,
                                isEn ? selectedCourse.titleEn : selectedCourse.titleId
                              );
                            } else {
                              playErrorTone(soundEnabled);
                              showToast(isEn ? 'Not quite! Try another option.' : 'Kurang tepat, coba pilihan lain!', 'warning');
                            }
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                            lessonQuizPick === idx
                              ? idx === activeLesson.quiz.correctIndex
                                ? 'bg-emerald-50 border-emerald-500 text-emerald-700'
                                : 'bg-rose-50 border-rose-400 text-rose-700'
                              : 'bg-white border-slate-200 hover:border-[#007074] text-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Course Reviews Section */}
              <div className="mb-6 pt-4 border-t border-slate-100">
                <h4 className="font-extrabold text-slate-800 text-xs uppercase tracking-wider mb-3">
                  {isEn ? 'Student Reviews' : 'Ulasan Siswa'} ({(courseReviews[selectedCourse.id] ?? []).length})
                </h4>
                {(courseReviews[selectedCourse.id] ?? []).length > 0 && (
                  <div className="space-y-2 mb-3 max-h-32 overflow-y-auto pr-1">
                    {(courseReviews[selectedCourse.id] ?? []).map((rev) => (
                      <div key={rev.id} className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                        <div className="flex items-center justify-between text-xs mb-1">
                          <span className="font-extrabold text-slate-800">{rev.author}</span>
                          <span className="text-amber-500 font-black">{'★'.repeat(rev.rating)}</span>
                        </div>
                        <p className="text-xs text-slate-600 font-medium">{rev.comment}</p>
                      </div>
                    ))}
                  </div>
                )}

                {selectedCourseEnrolled && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!reviewComment.trim()) return;
                      submitCourseReview(
                        selectedCourse.id,
                        reviewRating,
                        reviewComment.trim(),
                        isEn ? selectedCourse.titleEn : selectedCourse.titleId
                      );
                      setReviewComment('');
                    }}
                    className="flex flex-col sm:flex-row gap-2"
                  >
                    <select
                      value={reviewRating}
                      onChange={(e) => setReviewRating(Number(e.target.value))}
                      className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-extrabold text-amber-600 bg-white outline-none"
                    >
                      <option value={5}>★★★★★ (5)</option>
                      <option value={4}>★★★★☆ (4)</option>
                      <option value={3}>★★★☆☆ (3)</option>
                    </select>
                    <input
                      type="text"
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      placeholder={isEn ? 'Write a short review (+15 XP)...' : 'Tulis ulasan singkat (+15 XP)...'}
                      className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 focus:border-[#007074] text-xs font-medium outline-none"
                    />
                    <button
                      type="submit"
                      disabled={!reviewComment.trim()}
                      className="px-4 py-2 rounded-xl bg-[#007074] hover:bg-[#005C60] disabled:bg-slate-200 text-white text-xs font-extrabold"
                    >
                      {isEn ? 'Post' : 'Kirim'}
                    </button>
                  </form>
                )}
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                <div>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-0.5">
                    {isEn ? 'Fee' : 'Biaya'}
                  </p>
                  <span className={`font-black text-xl ${selectedCourse.priceNumeric === 0 ? 'text-amber-500' : 'text-slate-800'}`}>
                    {selectedCourse.priceNumeric === 0 && isEn ? 'Free' : selectedCourse.price}
                  </span>
                </div>

                {selectedCourseEnrolled ? (
                  <div className="flex flex-wrap gap-2">
                    {selectedCourseProgressPct === 100 && (
                      <button
                        type="button"
                        onClick={() => setCertificateCourse(selectedCourse)}
                        className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold py-3 px-4 rounded-xl transition-all shadow-md text-xs sm:text-sm"
                      >
                        🎓 {isEn ? 'View Certificate' : 'Lihat Sertifikat'}
                      </button>
                    )}
                    <button
                      onClick={() => {
                        const lang = mapCourseLangToTutorLang(selectedCourse.language);
                        const title = isEn ? selectedCourse.titleEn : selectedCourse.titleId;
                        handleCloseCourseModal();
                        navigate(`/learning?lang=${lang}&course=${encodeURIComponent(title)}`);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 px-5 rounded-xl transition-all shadow-lg active:scale-95 text-xs sm:text-sm"
                    >
                      {isEn ? 'AI Practice →' : 'Latihan AI →'}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      enrollCourse(
                        selectedCourse.id,
                        isEn ? selectedCourse.titleEn : selectedCourse.titleId
                      );
                      setActiveWeekCode(selectedCourse.syllabus[0]?.week ?? null);
                    }}
                    className="bg-[#007074] hover:bg-teal-700 text-white font-extrabold py-3 px-6 rounded-xl transition-all shadow-lg shadow-teal-900/20 active:scale-95 text-sm"
                  >
                    {isEn ? 'Enroll Now (+30 XP)' : 'Mulai Belajar (+30 XP)'}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CERTIFICATE MODAL */}
      {certificateCourse && (
        <CertificateModal
          studentName={user.name}
          courseTitle={isEn ? certificateCourse.titleEn : certificateCourse.titleId}
          instructor={certificateCourse.instructor}
          language={certificateCourse.language}
          certificateId={`HLE-CERT-${certificateCourse.id}-${new Date().getFullYear()}`}
          isEn={isEn}
          onClose={() => setCertificateCourse(null)}
        />
      )}

      {/* PLACEMENT TEST MODAL */}
      {isPlacementOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-[2rem] p-8 shadow-2xl relative">
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-[10px] font-black uppercase tracking-widest text-cyan-600 bg-cyan-50 px-2.5 py-1 rounded-full">
                  CEFR Placement Check
                </span>
                <h2 className="text-xl font-extrabold text-slate-800 mt-2">
                  {isEn ? 'Quick Level Assessment' : 'Tes Penempatan Level'}
                </h2>
              </div>
              <button
                onClick={() => setIsPlacementOpen(false)}
                className="w-9 h-9 rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 font-bold"
              >
                ✕
              </button>
            </div>

            {!placementDone ? (
              <div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-6">
                  <div
                    className="h-full bg-[#007074] transition-all duration-300"
                    style={{ width: `${((placementStep + 1) / placementQuestions.length) * 100}%` }}
                  />
                </div>
                <p className="text-xs font-extrabold text-slate-400 mb-2">
                  {isEn ? 'Question' : 'Pertanyaan'} {placementStep + 1} / {placementQuestions.length}
                </p>
                <p className="text-base font-extrabold text-slate-800 mb-5 leading-snug">
                  {placementQuestions[placementStep].question}
                </p>
                <div className="space-y-2.5">
                  {placementQuestions[placementStep].options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handlePlacementAnswer(idx)}
                      className="w-full text-left px-4 py-3.5 rounded-xl border-2 border-slate-100 hover:border-[#007074] hover:bg-cyan-50/50 font-bold text-sm text-slate-700 transition-all"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-[#007074] text-white flex items-center justify-center text-3xl font-black mx-auto mb-5 shadow-lg">
                  {placementResult?.level ?? 'B1'}
                </div>
                <h3 className="text-2xl font-extrabold text-slate-800 mb-2">
                  {isEn ? 'Your Estimated CEFR Level:' : 'Estimasi Level CEFR Anda:'} {placementResult?.level}
                </h3>
                <p className="text-sm text-slate-500 font-medium mb-6">
                  {isEn
                    ? `Score: ${placementResult?.score}/${placementResult?.total} weighted points. (+50 XP awarded!)`
                    : `Skor: ${placementResult?.score}/${placementResult?.total} poin berbobot. (+50 XP ditambahkan!)`}
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleApplyRecommendedFilter}
                    className="flex-1 bg-[#007074] hover:bg-[#005C60] text-white font-extrabold py-3.5 px-5 rounded-xl text-sm transition-all shadow-md"
                  >
                    {isEn ? 'Filter Recommended Courses' : 'Tampilkan Kursus yang Cocok'}
                  </button>
                  <button
                    onClick={() => setIsPlacementOpen(false)}
                    className="px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-sm"
                  >
                    {isEn ? 'Close' : 'Tutup'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* REQUEST NEW COURSE MODAL */}
      {isRequestModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-md rounded-[2rem] p-8 shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-extrabold text-slate-800">
                {isEn ? 'Request a New Course' : 'Ajukan Kursus Baru'}
              </h2>
              <button
                onClick={() => setIsRequestModalOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-rose-100 hover:text-rose-600 text-slate-500 font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleRequestSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1.5 uppercase">
                  {isEn ? 'Language' : 'Bahasa Target'}
                </label>
                <input
                  type="text"
                  value={reqLanguage}
                  onChange={(e) => setReqLanguage(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007074] outline-none text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1.5 uppercase">
                  {isEn ? 'Topic or Goal' : 'Topik atau Tujuan'}
                </label>
                <input
                  type="text"
                  value={reqTopic}
                  onChange={(e) => setReqTopic(e.target.value)}
                  placeholder={isEn ? 'e.g., Medical German or TOEFL Speaking' : 'Misal: Bahasa Jerman Medis / TOEFL Speaking'}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007074] outline-none text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1.5 uppercase">
                  {isEn ? 'Level' : 'Tingkat Kesulitan'}
                </label>
                <select
                  value={reqLevel}
                  onChange={(e) => setReqLevel(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-[#007074] outline-none text-sm font-medium bg-white"
                >
                  <option value="Pemula (A1-A2)">Pemula (A1-A2)</option>
                  <option value="Menengah (B1-B2)">Menengah (B1-B2)</option>
                  <option value="Mahir (C1-C2)">Mahir (C1-C2)</option>
                </select>
              </div>
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsRequestModalOpen(false)}
                  className="px-5 py-3 rounded-xl text-sm font-bold text-slate-500 hover:bg-slate-100"
                >
                  {isEn ? 'Cancel' : 'Batal'}
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl text-sm font-extrabold text-white bg-[#007074] hover:bg-[#005C60] shadow-md"
                >
                  {isEn ? 'Submit Request' : 'Kirim Pengajuan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursesPage;
