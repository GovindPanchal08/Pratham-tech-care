import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SmoothScroll from '../components/common/SmoothScroll';
import ScrollToTop from '../components/ui/ScrollToTop';
import RepairPopup from '../components/common/RepairPopup';

export default function MainLayout() {
  // const { pathname } = useLocation();

  // useEffect(() => {
  //   window.scrollTo({ top: 0, behavior: 'instant' });
  // }, [pathname]);

  return (
    <SmoothScroll>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 pt-16 lg:pt-18">
          <Outlet />
        </main>
        <Footer />
        <ScrollToTop />
        <RepairPopup />
      </div>
    </SmoothScroll>
  );
}
