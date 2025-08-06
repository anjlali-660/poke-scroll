import { usePokemonCollection } from '@/hooks/usePokemonCollection';
import { DraggablePokemonCard } from './DraggablePokemonCard';
import { DndContext, closestCenter, DragEndEvent } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useToast } from '@/hooks/use-toast';
import { Package, Sparkles } from 'lucide-react';

export const PokemonCollection = () => {
  const { collection, removeFromCollection, reorderCollection } = usePokemonCollection();
  const { toast } = useToast();

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      const oldIndex = collection.findIndex((pokemon) => pokemon.id === active.id);
      const newIndex = collection.findIndex((pokemon) => pokemon.id === over?.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        reorderCollection(oldIndex, newIndex);
      }
    }
  };

  const handleRemove = (pokemonId: number) => {
    const pokemon = collection.find(p => p.id === pokemonId);
    removeFromCollection(pokemonId);
    
    if (pokemon) {
      toast({
        title: "Removed from collection",
        description: `${pokemon.name} has been removed from your collection.`,
      });
    }
  };

  if (collection.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-24 h-24 bg-gradient-collection rounded-full flex items-center justify-center mb-6">
          <Package className="h-12 w-12 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-3">Your Collection is Empty</h2>
        <p className="text-muted-foreground max-w-md">
          Start discovering Pokemon and add them to your collection by clicking the + button on any Pokemon card!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Collection Header */}
      <div className="text-center space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">My Collection</h1>
          <Sparkles className="h-6 w-6 text-primary" />
        </div>
        <p className="text-muted-foreground">
          You have collected {collection.length} Pokemon! Drag to reorder them.
        </p>
      </div>

      {/* Draggable Collection Grid */}
      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={collection.map(pokemon => pokemon.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {collection.map((pokemon) => (
              <DraggablePokemonCard
                key={pokemon.id}
                pokemon={pokemon}
                onRemove={handleRemove}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
};