'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';
import { Search } from 'lucide-react';
import { createSwrFetcher } from '@/lib/fetcher';
import { searchStationsResponseSchema } from '@/schemas/search/search.schema';

const fetcher = createSwrFetcher(searchStationsResponseSchema);

export function SearchBar() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 300);
    return () => clearTimeout(timer);
  }, [query]);

  const { data: results } = useSWR(
    debouncedQuery.length > 0 ? `/api/search/stations?q=${encodeURIComponent(debouncedQuery)}` : null,
    fetcher
  );

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (stationId: string) => {
    setQuery('');
    setIsOpen(false);
    router.push(`/stations/${stationId}/toilets`);
  };

  return (
    <div ref={containerRef} className="relative max-w-md mx-auto">
      <div className="relative search-glow rounded-lg transition-shadow">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--color-text-muted)]" />
        <input
          type="search"
          placeholder="駅名を入力..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="w-full pl-12 pr-4 py-3 bg-[var(--card)] border border-[var(--border)] rounded-lg text-[var(--foreground)] placeholder:text-[var(--color-text-muted)] focus:outline-none transition-colors"
        />
      </div>
      {isOpen && results && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[var(--card)] border border-[var(--border)] rounded-lg shadow-2xl z-50 max-h-60 overflow-auto">
          {results.map((station, index) => (
            <button
              key={station.stationId}
              type="button"
              className="w-full px-4 py-3 text-left hover:bg-[var(--accent)] transition-colors flex items-center gap-3 card-interactive animate-fade-in-up"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => handleSelect(station.stationId)}
            >
              <div className="w-2 h-2 rounded-full bg-[var(--line-keihin-tohoku)]" />
              <span className="text-[var(--foreground)]">{station.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
