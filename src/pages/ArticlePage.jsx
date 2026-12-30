import React, { useEffect, useState } from 'react';
import { ArrowLeft, Calendar, Clock, Copy, Check, MessageCircle, ArrowRight } from 'lucide-react';
import { blogStore } from '../data/blogStore';
import { applyRouteSeo, navigateTo } from '../utils/seo';

function renderInlineFormatting(text) {
  const parts = String(text || '').split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

function renderArticleBody(content) {
  if (!content) return null;
  const lines = content.split('\n');
  const elements = [];
  let listItems = [];

  const flushList = (key) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={key} className="list-disc pl-6 space-y-2 my-4 text-slate-700 text-base leading-relaxed">
          {listItems}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((rawLine, index) => {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushList(`list-${index}`);
      return;
    }

    if (trimmed.startsWith('#### ')) {
      flushList(`list-${index}`);
      elements.push(
        <h3 key={index} className="font-serif text-xl sm:text-2xl font-semibold text-slate-900 mt-7 mb-3">
          {trimmed.replace(/^####\s+/, '')}
        </h3>
      );
    } else if (trimmed.startsWith('### ') || trimmed.startsWith('## ')) {
      flushList(`list-${index}`);
      elements.push(
        <h2 key={index} className="font-serif text-2xl sm:text-3xl font-semibold text-slate-900 mt-8 mb-3">
          {trimmed.replace(/^#{2,3}\s+/, '')}
        </h2>
      );
    } else if (trimmed.startsWith('- ') || /^\d+\.\s+/.test(trimmed)) {
      const cleaned = trimmed.replace(/^(-\s+|\d+\.\s+)/, '');
      listItems.push(<li key={`li-${index}`}>{renderInlineFormatting(cleaned)}</li>);
    } else {
      flushList(`list-${index}`);
      elements.push(
        <p key={index} className="text-slate-700 text-base sm:text-[1.0625rem] leading-relaxed my-4">
          {renderInlineFormatting(trimmed)}
        </p>
      );
    }
  });

  flushList('list-end');
  return elements;
}

export default function ArticlePage({ slug, onOpenContact }) {
  const [posts, setPosts] = useState(() => blogStore.getPublishedPosts());
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    blogStore.fetchPostsAsync().then((all) => {
      if (Array.isArray(all) && all.length > 0) {
        setPosts(all.filter((p) => p.status === 'published'));
      }
    });
  }, []);

  const article = posts.find(
    (p) =>
      p.slug?.toLowerCase() === slug?.toLowerCase() ||
      p.id?.toLowerCase() === slug?.toLowerCase()
  );

  const relatedPosts = posts.filter((p) => p.id !== article?.id).slice(0, 2);

  useEffect(() => {
    if (!article) return;
    const articlePath = `/article/${encodeURIComponent(article.slug || article.id)}`;
    applyRouteSeo({
      title: `${article.title} | Royal Haven Journal`,
      description: article.summary || article.title,
      path: articlePath,
      image: article.coverImage,
      type: 'article',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Journal', path: '/blog' },
        { name: article.title, path: articlePath },
      ],
      schema: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.summary,
        image: article.coverImage,
        datePublished: article.date,
        author: {
          '@type': 'Person',
          name: article.author || 'Royal Haven Realty & Property Managers Ltd.',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Royal Haven Realty & Property Managers Ltd.',
          url: 'https://www.royalhaven.com.ng',
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://www.royalhaven.com.ng${articlePath}`,
        },
      },
    });
  }, [article]);

  const handleLink = (e, path) => {
    e.preventDefault();
    navigateTo(path);
  };

  if (!article) {
    return (
      <section className="py-16 sm:py-24 bg-white text-slate-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-5">
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-slate-900">
            Article not found
          </h1>
          <p className="text-slate-600">
            This guide may have been moved or archived. Browse our latest landlord insights below.
          </p>
          <a
            href="/blog"
            onClick={(e) => handleLink(e, '/blog')}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#8A6218] text-white text-sm font-medium hover:bg-[#724F12]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Journal</span>
          </a>
        </div>
      </section>
    );
  }

  const shareUrl = `https://www.royalhaven.com.ng/article/${encodeURIComponent(article.slug || article.id)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsApp = () => {
    const msg = `Read this landlord guide from Royal Haven: "${article.title}"\n\n${shareUrl}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <article className="bg-white text-slate-900 pb-16 sm:pb-24">
      {/* Top Breadcrumb Bar */}
      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <a
            href="/blog"
            onClick={(e) => handleLink(e, '/blog')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Journal Articles</span>
          </a>
          <span className="text-xs font-medium text-[#8A6218]">{article.category}</span>
        </div>
      </div>

      {/* Article Header */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14">
        <header className="space-y-4">
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-slate-900 tracking-tight leading-[1.12] [text-wrap:balance]">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            {article.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200 text-xs sm:text-sm text-slate-600">
            <div className="flex flex-wrap items-center gap-4">
              <span className="font-medium text-slate-900">{article.author}</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime || '4 min read'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleWhatsApp}
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-400 text-xs font-medium text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[38px] px-3 py-1.5 rounded-lg border border-slate-200 hover:border-slate-400 text-xs font-medium text-slate-700 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy link'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Cover Photo */}
        {article.coverImage && (
          <div className="mt-8 aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        {/* Body */}
        <div className="mt-8">{renderArticleBody(article.content)}</div>

        {/* Advisory CTA */}
        <div className="mt-12 bg-slate-900 text-slate-50 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white">
              Need structured management for your property?
            </h2>
            <p className="text-sm text-slate-300">
              90% net rent remitted within 48 hours, vetted tenants, and photo-verified inspections.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenContact && onOpenContact({ service: 'Property Management' })}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#8A6218] hover:bg-[#724F12] text-white text-sm font-medium inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <span>Book consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Related Guides */}
        {relatedPosts.length > 0 && (
          <div className="mt-12 pt-8 border-t border-slate-200">
            <h2 className="font-serif text-xl font-semibold text-slate-900 mb-5">
              More from the Journal
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {relatedPosts.map((rel) => {
                const href = `/article/${encodeURIComponent(rel.slug || rel.id)}`;
                return (
                  <a
                    key={rel.id}
                    href={href}
                    onClick={(e) => handleLink(e, href)}
                    className="p-4 rounded-xl border border-slate-200 hover:border-slate-400 transition-colors space-y-1.5"
                  >
                    <span className="text-xs font-medium text-[#8A6218]">{rel.category}</span>
                    <h3 className="font-serif text-base font-semibold text-slate-900 leading-snug">
                      {rel.title}
                    </h3>
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
