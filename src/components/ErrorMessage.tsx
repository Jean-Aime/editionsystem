import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <AlertCircle size={48} className="text-stone-400 mb-6" />
      <h1
        className="font-cormorant text-4xl font-light text-gray-900 mb-4"
        style={{ fontFamily: "'Cormorant Garamond', serif" }}
      >
        Something Went Wrong
      </h1>
      <p
        className="text-sm font-montserrat text-stone-600 mb-8 max-w-md"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {message || 'We encountered an error loading this content. Please try again.'}
      </p>
      <div className="flex items-center gap-4">
        {onRetry && (
          <button
            onClick={onRetry}
            className="text-xs font-montserrat tracking-widest bg-gray-900 text-white px-8 py-3 hover:bg-gray-800 transition-all"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            TRY AGAIN
          </button>
        )}
        <Link
          to="/"
          className="text-xs font-montserrat tracking-widest border border-gray-900 px-8 py-3 hover:bg-gray-900 hover:text-white transition-all"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          GO HOME
        </Link>
      </div>
    </div>
  );
}
