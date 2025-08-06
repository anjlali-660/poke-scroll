import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  className?: string;
}

export const LoadingSpinner = ({ className }: LoadingSpinnerProps) => {
  return (
    <div className={cn("flex items-center justify-center p-8", className)}>
      <div className="relative">
        {/* loading spinner */}
        <div className="w-12 h-12 rounded-full border-4 border-muted animate-spin">
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3 h-3 bg-background rounded-full border-2 border-primary"></div>
        </div>
      </div>
    </div>
  );
};