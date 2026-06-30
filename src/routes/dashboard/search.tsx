import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useDebounce } from 'use-debounce'
import { DashboardLayout } from '#/components/dashboard/dashboard-layout'
import { ItemCard } from '#/components/dashboard/item-card'
import { searchItemsFn } from '#/utils/search.function'
import { Search, Loader2, Sparkles, FileSearch } from 'lucide-react'

export const Route = createFileRoute('/dashboard/search')({
  component: RouteComponent,
})

function RouteComponent() {
  const [query, setQuery] = useState('')
  const [debouncedQuery] = useDebounce(query, 500)

  const { data: results, isFetching } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => searchItemsFn({ data: { query: debouncedQuery } }),
    enabled: debouncedQuery.length > 2,
    // Removed placeholderData so stale results don't linger on new queries
  })

  // Derived state — single source of truth for what phase we're in
  const isTypingShort = query.length > 0 && query.length <= 2
  const isSearching = debouncedQuery.length > 2 && isFetching
  const hasResults = !isFetching && results && results.length > 0
  const hasNoResults =
    !isFetching && results && results.length === 0 && debouncedQuery.length > 2
  const isIdle = query.length === 0

  const SearchSkeleton = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="animate-pulse">
          <div className="bg-gray-100 rounded-xl h-32 p-4">
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-full mb-1"></div>
            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
      ))}
    </div>
  )

  const TypingIndicator = () => (
    <div className="flex items-center justify-center gap-1 py-2">
      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
    </div>
  )

  const SemanticSearchLoader = () => (
    <div className="flex flex-col items-center justify-center mt-12 space-y-4">
      <div className="relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-purple-200 rounded-full animate-ping"></div>
        </div>
        <div className="relative flex items-center justify-center">
          <Loader2 className="w-8 h-8 text-purple-600 animate-spin" />
        </div>
      </div>
      <div className="text-center space-y-2">
        <p className="text-sm font-medium text-gray-700">
          Searching semantically...
        </p>
        <p className="text-xs text-gray-400">
          Finding relevant matches in your knowledge base
        </p>
      </div>
    </div>
  )

  const ResultCount = ({ count }: { count: number }) => (
    <div className="flex items-center gap-2 mb-4">
      <Sparkles size={14} className="text-purple-500" />
      <span className="text-xs text-gray-500">
        Found {count} result{count !== 1 ? 's' : ''}
      </span>
    </div>
  )

  return (
    <DashboardLayout>
      <div className="p-6 max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-gray-900 mb-1">Search</h1>
          <p className="text-sm text-gray-500">
            Semantic search across your notes, URLs, and documents
          </p>
        </div>

        {/* Search Input */}
        <div className="relative mb-8">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask anything about your saved content..."
            className="w-full h-12 pl-10 pr-10 text-sm border border-gray-200 rounded-xl outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-100 transition-all bg-white"
          />
          {/* Spinner only shows when actively fetching — no full-page loader overlap */}
          {isSearching && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              <Loader2 size={16} className="text-purple-500 animate-spin" />
            </div>
          )}
        </div>

        {/* States — mutually exclusive, clear order of priority */}
        {isIdle && (
          <div className="flex flex-col items-center justify-center mt-16 text-center">
            <FileSearch size={48} className="text-gray-300 mb-3" />
            <p className="text-sm text-gray-400">
              Type to search across your saved items
            </p>
            <p className="text-xs text-gray-300 mt-1">
              Try "machine learning" or "project ideas"
            </p>
          </div>
        )}

        {isTypingShort && (
          <div className="flex flex-col items-center justify-center mt-12">
            <TypingIndicator />
            <p className="text-sm text-gray-400 mt-2">
              Type at least 3 characters...
            </p>
          </div>
        )}

        {/* Skeleton on initial load, subtle spinner-in-input on re-fetches */}
        {isSearching && !results && <SemanticSearchLoader />}
        {isSearching && results && <SearchSkeleton />}

        {hasNoResults && (
          <div className="flex flex-col items-center justify-center mt-16 text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-3">
              <Search size={24} className="text-gray-400" />
            </div>
            <p className="text-sm font-medium text-gray-700">
              No results found
            </p>
            <p className="text-xs text-gray-400 mt-1 max-w-sm">
              We couldn't find anything matching "{debouncedQuery}" in your
              library
            </p>
            <button
              onClick={() => setQuery('')}
              className="mt-4 text-xs text-purple-500 hover:text-purple-600 transition-colors"
            >
              Clear search
            </button>
          </div>
        )}

        {hasResults && (
          <>
            <ResultCount count={results.length} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          </>
        )}
      </div>
    </DashboardLayout>
  )
}
