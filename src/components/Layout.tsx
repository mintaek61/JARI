import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  activeSection?: string;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />

      <main className="flex-1 pt-[60px] w-full flex flex-col items-center px-[15px] py-[60px] min-h-[calc(100vh-60px)] bg-white shadow-[0_0_30px_rgba(0,0,0,0.1)]">
        <div className="w-full max-w-[720px] flex flex-col">
          {children}
        </div>
      </main>

      <Footer />
    </div>
  );
}
