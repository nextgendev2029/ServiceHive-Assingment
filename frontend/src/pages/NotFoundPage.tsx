import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Home } from 'lucide-react';
import { Button } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-screen flex flex-col justify-center items-center bg-[#FBFBFA] dark:bg-[#0C0C0C] px-4 transition-colors duration-200">
      <div className="flex flex-col items-center justify-center text-center max-w-sm">
        {/* Error icon */}
        <div className="text-stone-400 dark:text-stone-600 mb-5 flex items-center justify-center p-4 bg-stone-50 dark:bg-stone-900 border border-stone-150 dark:border-stone-850 rounded-full">
          <Compass size={40} className="animate-pulse" />
        </div>
        
        {/* Messages */}
        <h1 className="text-3xl font-extrabold text-stone-900 dark:text-stone-100 tracking-tight mb-2">
          404
        </h1>
        <h2 className="text-sm font-bold text-stone-850 dark:text-stone-200 mb-1.5">
          Page Not Found
        </h2>
        <p className="text-xs text-stone-400 dark:text-stone-500 max-w-xs mb-6 leading-relaxed">
          The requested page could not be located, or you may not have sufficient access permissions.
        </p>

        {/* Home Action */}
        <Button
          variant="primary"
          size="sm"
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-1.5 px-4"
        >
          <Home size={14} />
          Back to Dashboard
        </Button>
      </div>
    </div>
  );
};

export default NotFoundPage;
