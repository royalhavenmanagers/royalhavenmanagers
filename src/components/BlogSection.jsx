import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import {
  Search, Calendar, Clock, ArrowRight, X, BookOpen,
  ChevronLeft, ChevronRight, Share2, Copy, Check, Send, ArrowLeft
} from 'lucide-react';
import { blogStore } from '../data/blogStore';

export default function BlogSection({ onOpenContact }) {
  const [posts, setPosts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePost, setActivePost] = useState(null);
  const [copiedArticleId, setCopiedArticleId] = useState(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const published = blogStore.getPublishedPosts();
    setPosts(published);

    // Check URL parameters, path, and hash for direct article linking (e.g. /article/slug, ?article=slug or #article/slug)
    const checkDirectLink = (postList) => {
      const params = new URLSearchParams(window.location.search);
      let targetSlug = params.get('article');

      if (!targetSlug && (window.location.pathname.startsWith('/article/') || window.location.pathname.startsWith('/articles/'))) {
        const parts = window.location.pathname.split('/').filter(Boolean);
        if (parts.length >= 2) {
          targetSlug = decodeURIComponent(parts[1]);
        }
      }

      if (!targetSlug && window.location.hash) {
        if (window.location.hash.startsWith('#article/')) {
          targetSlug = window.location.hash.replace('#article/', '');
        } else if (window.location.hash.startsWith('#blog/')) {
          targetSlug = window.location.hash.replace('#blog/', '');
        }
      }

      if (targetSlug && postList && postList.length > 0) {
        const found = postList.find(p => p.slug === targetSlug || p.id === targetSlug);
        if (found) {
          setActivePost(found);
        }
      }
    };

    checkDirectLink(published);

    const onHashOrPop = () => {
      checkDirectLink(published);
    };
    window.addEventListener('hashchange', onHashOrPop);
    window.addEventListener('popstate', onHashOrPop);

    blogStore.fetchPostsAsync().then((allPosts) => {
      if (allPosts && allPosts.length > 0) {
        const activeOnly = allPosts.filter(p => p.status === 'published');
        setPosts(activeOnly);
        checkDirectLink(activeOnly);
      }
    });

    return () => {
      window.removeEventListener('hashchange', onHashOrPop);
      window.removeEventListener('popstate', onHashOrPop);
    };
  }, []);

  const getArticleShareUrl = (post) => {
    const origin = typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://www.royalhaven.com.ng';
    const target = post.slug || post.id;
    return `${origin}/article/${target}`;
  };

  const handleOpenPost = (post) => {
    setActivePost(post);
    try {
      const target = post.slug || post.id;
      window.history.replaceState(null, '', `?article=${target}#blog`);
    } catch {}
  };

  const handleClosePost = () => {
    setActivePost(null);
    try {
      const path = (window.location.pathname.startsWith('/article/') || window.location.pathname.startsWith('/articles/'))
        ? '/'
        : window.location.pathname;
      window.history.replaceState(null, '', path + '#blog');
    } catch {}
  };

  const handleCopyShareLink = (e, post) => {
    if (e) e.stopPropagation();
    const url = getArticleShareUrl(post);
    navigator.clipboard.writeText(url);
    setCopiedArticleId(post.id);
    setTimeout(() => setCopiedArticleId(null), 3000);
  };

  const handleShareWhatsApp = (e, post) => {
    if (e) e.stopPropagation();
    const url = getArticleShareUrl(post);
    const msg = `Read this insightful article from Royal Haven: "${post.title}"\n\nLink: ${url}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const handleShareTwitter = (e, post) => {
    if (e) e.stopPropagation();
    const url = getArticleShareUrl(post);
    const text = `Insightful read on real estate: "${post.title}" by Royal Haven`;
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank');
  };

  const handleShareLinkedIn = (e, post) => {
    if (e) e.stopPropagation();
    const url = getArticleShareUrl(post);
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
  };

  // Reset slider position to beginning when filters change
  useEffect(() => {
    if (swiperRef.current && !swiperRef.current.destroyed) {
      swiperRef.current.slideTo(0);
    }
  }, [selectedCategory, searchQuery]);

  // Listen for Escape key to close modal and lock body scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClosePost();
      }
    };

    if (activePost) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePost]);

  const categories = ['All', 'Property Management', 'Tenant Screening', 'Estate Surveying', 'Real Estate Advisory'];

  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.summary?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Helper to parse and render formatted content cleanly without raw markdown symbols
  const renderFormattedContent = (rawContent) => {
    if (!rawContent) return null;

    const lines = rawContent.split('\n');
    const elements = [];
    let currentList = [];

    const flushList = () => {
      if (currentList.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="space-y-3 my-5 pl-1">
            {currentList.map((item, idx) => (
              <li key={idx} className="flex items-start text-slate-700 text-base leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8A6218] mt-2.5 mr-3 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
        currentList = [];
      }
    };

    const parseInlineFormatting = (text) => {
      const parts = [];
      let remaining = text;
      let keyIdx = 0;

      while (remaining.length > 0) {
        const match = remaining.match(/\*\*(.+?)\*\*/);
        if (!match) {
          parts.push(remaining);
          break;
        }
        const matchIndex = match.index;
        if (matchIndex > 0) {
          parts.push(remaining.substring(0, matchIndex));
        }
        parts.push(
          <strong key={keyIdx++} className="font-semibold text-slate-900">
            {match[1]}
          </strong>
        );
        remaining = remaining.substring(matchIndex + match[0].length);
      }
      return parts;
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) {
        flushList();
        return;
      }

      if (trimmed.startsWith('### ')) {
        flushList();
        const title = trimmed.replace(/^###\s+/, '');
        elements.push(
          <h3 key={idx} className="font-serif text-2xl font-semibold text-slate-900 mt-8 mb-3 tracking-tight">
            {title}
          </h3>
        );
        return;
      }

      if (trimmed.startsWith('#### ')) {
        flushList();
        const title = trimmed.replace(/^####\s+/, '');
        elements.push(
          <h4 key={idx} className="font-serif text-xl font-semibold text-slate-900 mt-6 mb-2">
            {title}
          </h4>
        );
        return;
      }

      const listMatch = trimmed.match(/^(\d+\.|\-|\*)\s+(.+)/);
      if (listMatch) {
        currentList.push(parseInlineFormatting(listMatch[2]));
        return;
      }

      flushList();
      elements.push(
        <p key={idx} className="text-slate-700 text-base sm:text-[1.0625rem] leading-relaxed mb-4 [text-wrap:pretty]">
          {parseInlineFormatting(trimmed)}
        </p>
      );
    });

    flushList();
    return elements;
  };

  return (
    <section id="blog" className="py-12 sm:py-20 bg-slate-50 text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl space-y-2 mb-6 sm:mb-10">
          <h2 className="font-serif text-2xl sm:text-4xl font-semibold text-slate-900 tracking-tight [text-wrap:balance]">
            Journal &amp; Insights
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed [text-wrap:pretty]">
            Practical guidance on property management, tenant vetting, and asset protection across Nigeria.
          </p>
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-6 bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200">
          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[44px] px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 ${
                  selectedCategory === cat
                    ? 'bg-[#8A6218] text-white'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box & Slider Navigation Arrows */}
          <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
            <div className="relative flex-1 lg:w-64">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <input
                id="blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full min-h-[44px] pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-[#8A6218] focus:bg-white focus:ring-2 focus:ring-[#8A6218]/20 transition-colors duration-200"
              />
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                ref={prevRef}
                aria-label="Previous articles"
                className="w-11 h-11 rounded-lg bg-white border border-slate-200 hover:border-slate-400 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                ref={nextRef}
                aria-label="Next articles"
                className="w-11 h-11 rounded-lg bg-white border border-slate-200 hover:border-slate-400 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex items-center justify-end mb-3 md:hidden">
          <span className="text-xs text-slate-600 font-medium">
            Swipe sideways to browse articles
          </span>
        </div>

        {/* Articles Slider Container */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-slate-200 p-8 space-y-3">
            <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
            <h3 className="font-serif text-xl font-semibold text-slate-900">No Articles Found</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              There are no published articles matching your current category or search filter. Try adjusting your search query.
            </p>
          </div>
        ) : (
          <div className="relative">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={16}
              slidesPerView={1.12}
              breakpoints={{
                540: { slidesPerView: 1.5, spaceBetween: 20 },
                768: { slidesPerView: 2.2, spaceBetween: 24 },
                1024: { slidesPerView: 3, spaceBetween: 28 },
              }}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
                setTimeout(() => {
                  if (swiper && !swiper.destroyed && swiper.params?.navigation) {
                    swiper.params.navigation.prevEl = prevRef.current;
                    swiper.params.navigation.nextEl = nextRef.current;
                    swiper.navigation.destroy();
                    swiper.navigation.init();
                    swiper.navigation.update();
                  }
                }, 50);
              }}
              pagination={{ clickable: true, dynamicBullets: true }}
              autoplay={filteredPosts.length > 3 ? {
                delay: 5000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              } : false}
              className="!pb-14"
            >
              {filteredPosts.map((post) => (
                <SwiperSlide key={post.id} className="h-auto">
                  <article
                    onClick={() => handleOpenPost(post)}
                    className="bg-white rounded-xl border border-slate-200 hover:border-slate-300 transition-colors duration-200 overflow-hidden flex flex-col justify-between group h-full cursor-pointer select-none"
                  >
                    <div>
                      {/* Image Header */}
                      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>

                      {/* Body Content */}
                      <div className="p-6 space-y-3">
                        <p className="text-xs font-semibold text-[#8A6218]">
                          {post.category}
                        </p>

                        <h3 className="font-serif text-xl font-semibold text-slate-900 group-hover:text-[#8A6218] transition-colors duration-200 leading-snug line-clamp-2">
                          {post.title}
                        </h3>

                        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                          {post.summary}
                        </p>

                        <div className="pt-1 flex items-center gap-4 text-xs text-slate-600">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-slate-500" />
                            {post.date}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-slate-500" />
                            {post.readTime}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Footer Action */}
                    <div className="p-6 pt-0 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenPost(post);
                        }}
                        className="flex-1 min-h-[44px] px-4 py-2.5 rounded-lg border border-slate-200 text-slate-900 text-sm font-medium hover:bg-[#8A6218] hover:text-white hover:border-[#8A6218] transition-colors duration-200 inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
                      >
                        <span>Read Article</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleCopyShareLink(e, post)}
                        aria-label="Copy article link"
                        title="Copy article link"
                        className="w-11 h-11 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-slate-900 transition-colors duration-200 inline-flex items-center justify-center cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
                      >
                        {copiedArticleId === post.id ? (
                          <Check className="w-4 h-4 text-emerald-700" />
                        ) : (
                          <Share2 className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>

      {/* Full Dedicated Article Reading Modal */}
      {activePost && typeof document !== 'undefined' && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePost.title}
          className="fixed inset-0 z-[99999] bg-white text-slate-900 overflow-y-auto"
          style={{ isolation: 'isolate' }}
        >
          {/* Top Sticky Reading Bar */}
          <header className="sticky top-0 z-50 bg-white border-b border-slate-200">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleClosePost}
                className="min-h-[44px] inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-800 font-medium text-sm transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Articles</span>
              </button>

              <span className="hidden sm:inline-block text-sm font-medium text-slate-600 truncate max-w-xs">
                {activePost.category}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => handleCopyShareLink(e, activePost)}
                  className="min-h-[44px] px-3.5 py-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 text-sm font-medium transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
                  title="Copy link"
                >
                  {copiedArticleId === activePost.id ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-700" />
                      <span className="text-emerald-800">Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-4 h-4 text-slate-600" />
                      <span className="hidden sm:inline">Share</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleClosePost}
                  aria-label="Close article"
                  className="w-11 h-11 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 inline-flex items-center justify-center transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          </header>

          {/* Main Article Content */}
          <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-14 space-y-8">
            {/* Category, Date & Read Time */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-4 text-sm">
                <span className="font-semibold text-[#8A6218]">
                  {activePost.category}
                </span>
                <span className="text-slate-600 inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  {activePost.date}
                </span>
                <span className="text-slate-600 inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-slate-500" />
                  {activePost.readTime}
                </span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight leading-tight [text-wrap:balance]">
                {activePost.title}
              </h1>
            </div>

            {/* Author Byline & Quick Share Strip */}
            <div className="p-4 sm:p-5 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-slate-900 flex items-center justify-center text-slate-50 font-serif font-semibold text-sm shrink-0">
                  RH
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900">{activePost.author}</p>
                  <p className="text-xs text-slate-600">Royal Haven Realty &amp; Property Managers Ltd.</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-200">
                <button
                  type="button"
                  onClick={(e) => handleShareWhatsApp(e, activePost)}
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-medium transition-colors duration-200 inline-flex items-center gap-1.5 cursor-pointer"
                  title="Share on WhatsApp"
                >
                  <Send className="w-3.5 h-3.5 text-slate-600" />
                  <span>WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handleShareTwitter(e, activePost)}
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-medium transition-colors duration-200 cursor-pointer"
                  title="Share on X"
                >
                  X
                </button>

                <button
                  type="button"
                  onClick={(e) => handleShareLinkedIn(e, activePost)}
                  className="min-h-[44px] px-3 py-2 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-800 text-xs font-medium transition-colors duration-200 cursor-pointer"
                  title="Share on LinkedIn"
                >
                  LinkedIn
                </button>

                <button
                  type="button"
                  onClick={(e) => handleCopyShareLink(e, activePost)}
                  aria-label="Copy link"
                  title="Copy link"
                  className="w-11 h-11 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 inline-flex items-center justify-center transition-colors duration-200 cursor-pointer"
                >
                  {copiedArticleId === activePost.id ? (
                    <Check className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Featured Image */}
            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <img
                src={activePost.coverImage}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Summary Takeaway */}
            {activePost.summary && (
              <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <p className="text-xs font-semibold text-slate-600">
                  Key takeaway
                </p>
                <p className="font-serif text-lg sm:text-xl text-slate-900 italic leading-relaxed [text-wrap:pretty]">
                  “{activePost.summary}”
                </p>
              </div>
            )}

            {/* Formatted Content */}
            <div className="max-w-[65ch] text-slate-700 leading-relaxed">
              {renderFormattedContent(activePost.content)}
            </div>

            {/* Dedicated Bottom Sharing Card */}
            <div className="mt-12 p-6 sm:p-8 rounded-xl bg-slate-50 border border-slate-200 text-center space-y-4">
              <div className="space-y-1.5">
                <h4 className="font-serif text-xl font-semibold text-slate-900">
                  Share this Article
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Know a property owner, investor, or landlord who would find this valuable? Share it directly.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={(e) => handleShareWhatsApp(e, activePost)}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Share on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={(e) => handleShareTwitter(e, activePost)}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-900 font-medium text-sm transition-colors duration-200 cursor-pointer"
                >
                  Share on X
                </button>

                <button
                  type="button"
                  onClick={(e) => handleShareLinkedIn(e, activePost)}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-900 font-medium text-sm transition-colors duration-200 cursor-pointer"
                >
                  Share on LinkedIn
                </button>

                <button
                  type="button"
                  onClick={(e) => handleCopyShareLink(e, activePost)}
                  className="min-h-[44px] px-4 py-2.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-900 font-medium text-sm transition-colors duration-200 inline-flex items-center gap-2 cursor-pointer"
                >
                  {copiedArticleId === activePost.id ? (
                    <Check className="w-4 h-4 text-emerald-700" />
                  ) : (
                    <Copy className="w-4 h-4 text-slate-600" />
                  )}
                  <span>{copiedArticleId === activePost.id ? 'Link Copied' : 'Copy Article Link'}</span>
                </button>
              </div>
            </div>

            {/* Executive Advisory CTA */}
            <div className="p-6 sm:p-8 rounded-xl bg-slate-900 text-slate-50 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="space-y-2 max-w-md">
                <h4 className="font-serif text-2xl font-semibold text-slate-50">
                  Need Professional Property Management?
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Royal Haven provides tenant screening, rent collection, and facility maintenance across Lagos and Ogun State.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    handleClosePost();
                    onOpenContact();
                  }}
                  className="min-h-[44px] px-5 py-3 rounded-lg bg-[#8A6218] hover:bg-[#724F12] text-white font-medium text-sm transition-colors duration-200 cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A6218] focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  Request Consultation
                </button>
                <button
                  type="button"
                  onClick={handleClosePost}
                  className="min-h-[44px] px-4 py-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 font-medium text-sm transition-colors duration-200 cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
                >
                  Back to Website
                </button>
              </div>
            </div>
          </main>
        </div>,
        document.body
      )}
    </section>
  );
}
