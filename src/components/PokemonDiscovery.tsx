import { useEffect, useRef, useCallback } from 'react';
import { usePokemonInfiniteQuery } from '@/hooks/usePokemonInfiniteQuery';
import { PokemonGrid } from './PokemonGrid';
import { LoadingSpinner } from './LoadingSpinner';
import { Search, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const PokemonDiscovery = () => {
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
    refetch,
  } = usePokemonInfiniteQuery();

  const loadMoreRef = useRef<HTMLDivElement>(null);

  // Intersection Observer for infinite scrolling
  const handleObserver = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      const [target] = entries;
      if (target.isIntersecting && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage]
  );

  useEffect(() => {
    const element = loadMoreRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(handleObserver, {
      threshold: 0.1,
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, [handleObserver]);

  // Flatten all Pokemon from all pages
  const allPokemon = data?.pages?.flatMap(page => page.pokemon) || [];

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Search className="h-6 w-6 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Discover Pokemon</h1>
          </div>
          <p className="text-muted-foreground">Loading amazing Pokemon for you...</p>
        </div>
        <LoadingSpinner />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
          <AlertCircle className="h-8 w-8 text-destructive" />
        </div>
        <h2 className="text-2xl font-bold text-foreground">Oops! Something went wrong</h2>
        <p className="text-muted-foreground max-w-md">
          {error?.message || 'Failed to load Pokemon. Please check your connection and try again.'}
        </p>
        <Button onClick={() => refetch()} variant="outline">
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Discovery Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Search className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Discover Pokemon</h1>
        </div>
        <p className="text-muted-foreground">
          Scroll down to discover more Pokemon and add them to your collection!
        </p>
      </div>

      {/* Pokemon Grid */}
      {allPokemon.length > 0 && (
        <PokemonGrid pokemon={allPokemon} />
      )}

      {/* Loading trigger for infinite scroll */}
      <div ref={loadMoreRef} className="py-8">
        {isFetchingNextPage && (
          <div className="text-center">
            <p className="text-white text-lg">Loading more Pokemon...</p>
            <LoadingSpinner />
          </div>
        )}
      </div>

      {/* End of results message */}
      {!hasNextPage && allPokemon.length > 0 && (
        <div className="text-center py-8">
          <p className="text-muted-foreground">
            🎉 You've discovered all available Pokemon! Great job!
          </p>
        </div>
      )}
    </div>
  );
};