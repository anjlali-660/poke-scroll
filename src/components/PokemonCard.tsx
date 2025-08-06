import { Pokemon } from '@/types/pokemon';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Plus, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PokemonCardProps {
  pokemon: Pokemon;
  isInCollection?: boolean;
  onAddToCollection?: (pokemon: Pokemon) => void;
  showAddButton?: boolean;
  className?: string;
}

const getTypeColor = (type: string): string => {
  const typeColors: Record<string, string> = {
    fire: 'bg-red-500 text-white',
    water: 'bg-cyan-400 text-white',
    grass: 'bg-green-500 text-white',
    electric: 'bg-yellow-400 text-white',
    psychic: 'bg-pink-500 text-white',
    ice: 'bg-blue-200 text-black',
    dragon: 'bg-gray-600 text-white',
    dark: 'bg-gray-800 text-white',
    fairy: 'bg-pink-300 text-black',
    poison: 'bg-gray-500 text-white',
    ground: 'bg-yellow-600 text-white',
    flying: 'bg-gray-400 text-white',
    bug: 'bg-green-400 text-white',
    rock: 'bg-yellow-800 text-white',
    ghost: 'bg-purple-600 text-white',
    steel: 'bg-gray-300 text-black',
    fighting: 'bg-red-600 text-white',
    normal: 'bg-gray-300 text-black',
  };
  return typeColors[type] || 'bg-gray-300 text-black';
};

const getTypeGradient = (type: string): string => {
  const typeGradients: Record<string, string> = {
    fire: 'from-red-400 to-orange-500',
    water: 'from-blue-400 to-cyan-500',
    grass: 'from-green-400 to-green-600',
    electric: 'from-yellow-400 to-yellow-500',
    psychic: 'from-pink-400 to-purple-500',
    ice: 'from-blue-200 to-blue-400',
    dragon: 'from-purple-500 to-indigo-600',
    dark: 'from-gray-600 to-gray-800',
    fairy: 'from-pink-300 to-pink-500',
    poison: 'from-purple-400 to-purple-600',
    ground: 'from-yellow-600 to-orange-600',
    flying: 'from-blue-300 to-purple-400',
    bug: 'from-green-400 to-lime-500',
    rock: 'from-yellow-700 to-orange-700',
    ghost: 'from-purple-500 to-purple-700',
    steel: 'from-gray-400 to-gray-600',
    fighting: 'from-red-500 to-red-700',
    normal: 'from-gray-300 to-gray-500',
  };
  return typeGradients[type] || 'from-gray-300 to-gray-500';
};

export const PokemonCard = ({
  pokemon,
  isInCollection = false,
  onAddToCollection,
  showAddButton = true,
  className,
}: PokemonCardProps) => {
  const handleAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onAddToCollection && !isInCollection) {
      onAddToCollection(pokemon);
    }
  };

  const primaryType = pokemon.types[0]?.type.name || 'normal';
  const hp = pokemon.stats.find(stat => stat.stat.name === 'hp')?.base_stat || 0;
  const attack = pokemon.stats.find(stat => stat.stat.name === 'attack')?.base_stat || 0;
  const defense = pokemon.stats.find(stat => stat.stat.name === 'defense')?.base_stat || 0;

  const imageUrl = pokemon.sprites.other['official-artwork']?.front_default || 
                   pokemon.sprites.front_default;

  return (
    <Card className={cn(
      "bg-white rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden",
      className
    )}>
      <CardContent className="p-6">
        <div className="relative">
          {/* Add/Remove Button */}
          {showAddButton && (
            <Button
              size="sm"
              className={cn(
                "absolute -top-2 -right-2 w-8 h-8 p-0 rounded-full shadow-md z-10",
                isInCollection 
                  ? "bg-red-500 hover:bg-red-600 text-white" 
                  : "bg-green-500 hover:bg-green-600 text-white"
              )}
              onClick={handleAddClick}
            >
              {isInCollection ? (
                <span className="text-lg">×</span>
              ) : (
                <Plus className="h-4 w-4" />
              )}
            </Button>
          )}

          {/* Circular Pokemon Image */}
          <div className="flex justify-center mb-4">
            <div className={cn(
              "w-24 h-24 rounded-full bg-gradient-to-br flex items-center justify-center p-1",
              getTypeGradient(primaryType)
            )}>
              <div className="w-full h-full rounded-full bg-white/20 flex items-center justify-center">
                <img
                  src={imageUrl}
                  alt={pokemon.name}
                  className="w-16 h-16 object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Pokemon Name */}
          <h3 className="text-xl font-bold text-gray-800 text-center mb-3 capitalize">
            {pokemon.name}
          </h3>

          {/* Type Badges */}
          <div className="flex justify-center gap-2 mb-4">
            {pokemon.types.map((type, index) => (
              <Badge
                key={index}
                className={cn(
                  "text-xs font-bold px-3 py-1 border-0 uppercase tracking-wide",
                  getTypeColor(type.type.name)
                )}
              >
                {type.type.name}
              </Badge>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">{hp}</p>
              <p className="text-xs text-gray-500 font-medium">HP</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{attack}</p>
              <p className="text-xs text-gray-500 font-medium">Attack</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-blue-600">{defense}</p>
              <p className="text-xs text-gray-500 font-medium">Defense</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};