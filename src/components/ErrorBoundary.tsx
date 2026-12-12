import React from 'react';
import { AvenueLogo } from './AvenueLogo';

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Unexpected application error.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#080808] text-[#F1E9DC] flex flex-col items-center justify-center p-6 text-center">
          <AvenueLogo variant="full" />
          <h1 className="mt-8 text-2xl sm:text-3xl font-serif text-[#F1E9DC]">
            Müvəqqəti texniki xəta baş verdi
          </h1>
          <p className="mt-3 max-w-md text-sm text-[#9E988E]">
            Zəhmət olmasa səhifəni yeniləyin. Problem davam edərsə, satış və texniki dəstək komandamızla əlaqə saxlayın.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-3 border border-[#C9A15B] text-[#C9A15B] text-xs uppercase tracking-[0.2em] hover:bg-[#C9A15B] hover:text-[#080808] transition-colors cursor-pointer"
          >
            Səhifəni yenilə
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
