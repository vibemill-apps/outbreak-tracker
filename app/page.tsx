'use client';

import { useState } from 'react';
import { stats, timeline, news } from '@/lib/data';

export default function Home() {
  const [activeTab, setActiveTab] = useState('stats');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNews = news.filter((item) =>
    item.headline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-850 text-slate-100 font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-950 via-slate-900 to-amber-950 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-4 flex items-center gap-2">
            <span className="inline-block h-3 w-3 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-xs uppercase tracking-widest text-red-400 font-semibold">
              Active Outbreak Alert
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
            Hantavirus Outbreak Tracker
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Real-time monitoring of the hantavirus outbreak. Cases reported across multiple countries. 
            Health officials urge caution.
          </p>
          <div className="mt-8 flex flex-wrap gap-8">
            <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm border border-white/10">
              <p className="text-sm uppercase text-slate-400">Confirmed Cases</p>
              <p className="text-5xl font-bold text-red-400">{stats.totalCases.toLocaleString()}</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm border border-white/10">
              <p className="text-sm uppercase text-slate-400">Deaths</p>
              <p className="text-5xl font-bold text-amber-400">{stats.deaths.toLocaleString()}</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-6 backdrop-blur-sm border border-white/10">
              <p className="text-sm uppercase text-slate-400">Countries</p>
              <p className="text-5xl font-bold text-emerald-400">{stats.countriesAffected}</p>
            </div>
          </div>
        </div>
        {/* Decorative gradient blob */}
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-red-600/20 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-amber-600/10 blur-3xl"></div>
      </section>

      {/* Tab Navigation */}
      <div className="mx-auto max-w-6xl px-6 py-8">
        <div className="flex flex-wrap gap-2 border-b border-slate-700 pb-2">
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              activeTab === 'stats'
                ? 'bg-red-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Outbreak Stats
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              activeTab === 'timeline'
                ? 'bg-red-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Timeline
          </button>
          <button
            onClick={() => setActiveTab('news')}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
              activeTab === 'news'
                ? 'bg-red-600 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            News & Updates
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-6">
          {activeTab === 'stats' && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-xl bg-slate-800/50 p-6 border border-slate-700">
                <p className="text-sm text-slate-400">Recovery Rate</p>
                <p className="text-3xl font-bold text-emerald-400">{stats.recoveryRate}%</p>
              </div>
              <div className="rounded-xl bg-slate-800/50 p-6 border border-slate-700">
                <p className="text-sm text-slate-400">Hospitalized</p>
                <p className="text-3xl font-bold text-amber-400">{stats.hospitalized}</p>
              </div>
              <div className="rounded-xl bg-slate-800/50 p-6 border border-slate-700">
                <p className="text-sm text-slate-400">Critical</p>
                <p className="text-3xl font-bold text-red-400">{stats.critical}</p>
              </div>
              <div className="rounded-xl bg-slate-800/50 p-6 border border-slate-700">
                <p className="text-sm text-slate-400">Transmission Rate (R₀)</p>
                <p className="text-3xl font-bold text-rose-400">{stats.r0}</p>
              </div>
              <div className="rounded-xl bg-slate-800/50 p-6 border border-slate-700">
                <p className="text-sm text-slate-400">Last Updated</p>
                <p className="text-lg font-semibold text-slate-200">{stats.lastUpdated}</p>
              </div>
              <div className="rounded-xl bg-slate-800/50 p-6 border border-slate-700">
                <p className="text-sm text-slate-400">Status</p>
                <p className="text-lg font-semibold text-red-400">{stats.status}</p>
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="space-y-4">
              {timeline.map((event, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-lg bg-slate-800/30 p-4 border border-slate-700"
                >
                  <div className="flex-shrink-0 w-20 text-sm text-slate-400">{event.date}</div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-100">{event.event}</p>
                    {event.source && (
                      <p className="mt-1 text-xs text-slate-500">Source: {event.source}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'news' && (
            <div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Search headlines..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-lg bg-slate-800 px-4 py-2 text-sm text-slate-200 placeholder-slate-500 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>
              <div className="space-y-4">
                {filteredNews.length === 0 ? (
                  <p className="text-sm text-slate-500">No news items match your search.</p>
                ) : (
                  filteredNews.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-lg bg-slate-800/30 p-4 border border-slate-700 hover:bg-slate-800/50 transition-colors"
                    >
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block"
                      >
                        <h3 className="text-lg font-semibold text-slate-100 hover:text-red-400 transition-colors">
                          {item.headline}
                        </h3>
                      </a>
                      <p className="mt-1 text-sm text-slate-400">{item.summary}</p>
                      <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                        <span>{item.source}</span>
                        <span>•</span>
                        <span>{item.date}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}