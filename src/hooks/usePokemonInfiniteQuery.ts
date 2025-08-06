import { useInfiniteQuery } from '@tanstack/react-query';
import { Pokemon, PokemonListResponse } from '@/types/pokemon';

const POKEMON_API_BASE = 'https://pokeapi.co/api/v2';
const POKEMON_PER_PAGE = 6;

const fetchPokemonList = async (offset: number): Promise<PokemonListResponse> => {
  const response = await fetch(`${POKEMON_API_BASE}/pokemon?limit=${POKEMON_PER_PAGE}&offset=${offset}`);
  if (!response.ok) {
    throw new Error('Failed to fetch Pokemon list');
  }
  return response.json();
};

const fetchPokemonDetails = async (url: string): Promise<Pokemon> => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch Pokemon details');
  }
  return response.json();
};

export const usePokemonInfiniteQuery = () => {
  return useInfiniteQuery({
    queryKey: ['pokemon'],
    queryFn: async ({ pageParam = 0 }) => {
      const listResponse = await fetchPokemonList(pageParam);
      
      // Fetch detailed data for each Pokemon
      const pokemonDetails = await Promise.all(
        listResponse.results.map(pokemon => fetchPokemonDetails(pokemon.url))
      );

      return {
        ...listResponse,
        pokemon: pokemonDetails,
      };
    },
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage.next) return undefined;
      return allPages.length * POKEMON_PER_PAGE;
    },
    initialPageParam: 0,
  });
};