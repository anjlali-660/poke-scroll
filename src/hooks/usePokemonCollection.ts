import { useState, useEffect } from 'react';
import { CollectedPokemon, Pokemon } from '@/types/pokemon';

const COLLECTION_STORAGE_KEY = 'pokemon-collection';

export const usePokemonCollection = () => {
  const [collection, setCollection] = useState<CollectedPokemon[]>([]);

  // Load collection from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(COLLECTION_STORAGE_KEY);
    if (saved) {
      try {
        const parsedCollection = JSON.parse(saved);
        setCollection(parsedCollection);
      } catch (error) {
        console.error('Failed to load collection from localStorage:', error);
      }
    }
  }, []);

  // Save collection to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(COLLECTION_STORAGE_KEY, JSON.stringify(collection));
  }, [collection]);

  const addToCollection = (pokemon: Pokemon) => {
    const isAlreadyCollected = collection.some(p => p.id === pokemon.id);
    if (isAlreadyCollected) {
      return false;
    }

    const collectedPokemon: CollectedPokemon = {
      ...pokemon,
      dateAdded: new Date().toISOString(),
      order: collection.length,
    };

    setCollection(prev => [...prev, collectedPokemon]);
    return true;
  };

  const removeFromCollection = (pokemonId: number) => {
    setCollection(prev => prev.filter(p => p.id !== pokemonId));
  };

  const reorderCollection = (dragIndex: number, hoverIndex: number) => {
    setCollection(prev => {
      const newCollection = [...prev];
      const draggedPokemon = newCollection[dragIndex];
      newCollection.splice(dragIndex, 1);
      newCollection.splice(hoverIndex, 0, draggedPokemon);
      
      // Update order values
      return newCollection.map((pokemon, index) => ({
        ...pokemon,
        order: index,
      }));
    });
  };

  const isInCollection = (pokemonId: number) => {
    return collection.some(p => p.id === pokemonId);
  };

  return {
    collection,
    addToCollection,
    removeFromCollection,
    reorderCollection,
    isInCollection,
  };
};