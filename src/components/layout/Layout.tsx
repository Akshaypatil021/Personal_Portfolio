import { ReactNode } from 'react';
import TopHeader from './TopHeader';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-canvas text-white font-sans antialiased flex flex-col justify-between selection:bg-white selection:text-canvas relative">
      {/* Sleek Minimal Sticky Header with 1px dotted hairline bottom border */}
      <TopHeader />

      {/* Main Centered Content Canvas framed by:
          - Left vertical dotted hairline: border-l border-dotted border-hairline
          - Right vertical dotted hairline: border-r border-dotted border-hairline
          - Inner horizontal dotted lines between every section */}
      <div className="w-full flex-grow flex justify-center">
        <main className="home-content w-full max-w-[798px] border-l border-r border-dotted border-hairline px-4 sm:px-6 py-0 mb-[40px] relative">
          {children}
        </main>
      </div>

      {/* Dotted border minimal footer */}
      <Footer />
    </div>
  );
};

export default Layout;
