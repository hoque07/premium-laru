import { Outlet } from 'react-router-dom';
import { AnimatedBackground } from './AnimatedBackground';
import { Footer } from './Footer';
import { Header } from './Header';
import { ScrollToTop } from './ScrollToTop';
import { ToastStack } from './ToastStack';

export function Layout() {
  return (
    <div className="app-shell">
      <AnimatedBackground />
      <ScrollToTop />
      <Header />
      <main><Outlet /></main>
      <Footer />
      <ToastStack />
    </div>
  );
}
