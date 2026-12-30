import React from 'react';
import { RefreshCw } from 'lucide-react';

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
      message: error?.message || 'Ocorreu um erro inesperado ao exibir esta seção.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('UI ErrorBoundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F5F5F5] dark:bg-[#081520] px-6 py-12">
          <div className="max-w-md w-full bg-white dark:bg-[#0F2333] border border-[#0B3954]/10 dark:border-white/10 rounded-2xl p-8 text-center shadow-sm">
            <h1 className="text-xl font-semibold text-[#0B3954] dark:text-white mb-3">
              Ops, algo interrompeu o carregamento
            </h1>
            <p className="text-sm text-[#1F2937]/75 dark:text-[#CBD9E4] mb-6 leading-relaxed">
              Tente recarregar a página para restaurar todos os recursos do consultório.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#087E8B] hover:bg-[#06636E] text-white text-sm font-medium transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Recarregar página
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
