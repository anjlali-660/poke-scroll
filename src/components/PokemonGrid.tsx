import { Pokemon } from '@/types/pokemon';
import { PokemonCard } from './PokemonCard';
import { usePokemonCollection } from '@/hooks/usePokemonCollection';
import { useToast } from '@/hooks/use-toast';

interface PokemonGridProps {
  pokemon: Pokemon[];
  showAddButton?: boolean;
}

export const PokemonGrid = ({ pokemon, showAddButton = true }: PokemonGridProps) => {
  const { addToCollection, isInCollection } = usePokemonCollection();
  const { toast } = useToast();

  const handleAddToCollection = (pokemon: Pokemon) => {
    const success = addToCollection(pokemon);
    if (success) {
      toast({
        title: "Added to collection!",
        description: `${pokemon.name} has been added to your collection.`,
      });
    } else {
      toast({
        title: "Already in collection",
        description: `${pokemon.name} is already in your collection.`,
        variant: "destructive",
      });
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {pokemon.map((poke) => (
        <PokemonCard
          key={poke.id}
          pokemon={poke}
          isInCollection={isInCollection(poke.id)}
          onAddToCollection={handleAddToCollection}
          showAddButton={showAddButton}
        />
      ))}
    </div>
  );
};