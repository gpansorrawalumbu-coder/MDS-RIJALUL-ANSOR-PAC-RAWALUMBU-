import React from 'react';
import { RefreshCw, AlertTriangle } from 'lucide-react';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class AppErrorBoundary extends React.Component<Props, State> {
  declare props: Props;
  declare setState: (state: Partial<State>) => void;
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Terjadi kesalahan saat memuat tampilan.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo): void {
    console.error('AppErrorBoundary caught error:', error, info.componentStack);
  }

  private handleReload = () => {
    try {
      window.location.reload();
    } catch {
      this.setState({ hasError: false, message: '' });
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100dvh] w-full bg-[#06381e] text-white flex items-center justify-center p-6 font-sans">
          <div className="w-full max-w-sm rounded-3xl bg-white/10 backdrop-blur-md border border-amber-400/40 p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-400/20 border border-amber-300/50 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-amber-300" />
            </div>
            <div className="space-y-1.5">
              <h1 className="text-base font-extrabold text-amber-200">
                Tampilan Gagal Dimuat
              </h1>
              <p className="text-xs text-emerald-100/90 leading-relaxed">
                Aplikasi mengalami kendala sementara saat dibuka. Silakan muat ulang halaman.
              </p>
              {this.state.message && (
                <p className="text-[10.5px] font-mono text-amber-100/80 bg-black/30 rounded-xl px-3 py-2 break-words mt-2">
                  {this.state.message}
                </p>
              )}
            </div>
            <button
              onClick={this.handleReload}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#06381e] font-extrabold text-xs flex items-center justify-center gap-2 cursor-pointer active:scale-95 transition-all"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Muat Ulang Aplikasi</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
