import { useState } from 'react';
import { PokemonDiscovery } from '@/components/PokemonDiscovery';
import { PokemonCollection } from '@/components/PokemonCollection';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Package, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

type TabType = 'discovery' | 'collection';

const Index = () => {
  const [activeTab, setActiveTab] = useState<TabType>('discovery');

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/20">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 to-purple-900 py-8">
        <div className="container mx-auto px-4 text-center">
          {/* Title Section */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-white mb-2 flex items-center justify-center gap-2">
              🔥 Pokemon Collection App
            </h1>
            <p className="text-blue-100 text-lg">
              Discover, collect, and organize your favorite Pokemon!
            </p>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4">
            <Button
              onClick={() => setActiveTab('discovery')}
              className={cn(
                "px-6 py-3 rounded-full font-medium transition-all duration-200",
                activeTab === 'discovery' 
                  ? "bg-purple-600 text-white hover:bg-purple-700" 
                  : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
              )}
            >
              Discover Pokemon
            </Button>
            <Button
              onClick={() => setActiveTab('collection')}
              className={cn(
                "px-6 py-3 rounded-full font-medium transition-all duration-200",
                activeTab === 'collection' 
                  ? "bg-blue-600 text-white hover:bg-blue-700" 
                  : "bg-white/10 text-white border border-white/20 hover:bg-white/20"
              )}
            >
              My Collection (3)
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Card className="bg-card/50 backdrop-blur-sm border-border/50 shadow-card">
          <CardContent className="p-6">
            {activeTab === 'discovery' && <PokemonDiscovery />}
            {activeTab === 'collection' && <PokemonCollection />}
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border/50 py-6 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            Built with ❤️ using React, TanStack Query, and the{' '}
            <a 
              href="https://pokeapi.co" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              PokeAPI
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
