import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { CollectedPokemon } from '@/types/pokemon';
import { PokemonCard } from './PokemonCard';
import { GripVertical, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface DraggablePokemonCardProps {
  pokemon: CollectedPokemon;
  onRemove: (pokemonId: number) => void;
}

export const DraggablePokemonCard = ({ pokemon, onRemove }: DraggablePokemonCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: pokemon.id });

  // dnd-kit style transfom & transition
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // rmv from collection
  const handleRemove = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onRemove(pokemon.id);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "relative group",
        isDragging && "opacity-50 z-50" // fade when dragging
      )}
    >
      {/* drag icon top-left */}
      <div
        {...attributes}
        {...listeners}
        className="absolute top-2 left-2 z-10 p-1 bg-background/80 rounded-md opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing"
      >
        <GripVertical className="h-4 w-4 text-muted-foreground" />
      </div>

      {/* delete btn top-right */}
      <Button
        size="sm"
        variant="destructive"
        className="absolute top-2 right-2 z-10 w-6 h-6 p-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={handleRemove}
      >
        <X className="h-3 w-3" />
      </Button>

      {/* actual card below controls */}
      <PokemonCard
        pokemon={pokemon}
        showAddButton={false}
        className={isDragging ? "shadow-lg scale-105" : ""}
      />
    </div>
  );
};
