import { useCallback, useEffect, useState } from 'react';
import { FloatingWidgets } from './components/FloatingWidgets';
import { Footer } from './components/Footer';
import { InfoModal } from './components/InfoModal';
import { Navbar } from './components/Navbar';
import { STITCH_IMAGES } from './data/assets';
import { INITIAL_LOCKER_ITEMS, INITIAL_TICKETS } from './data/content';
import { DownloadsPage } from './pages/DownloadsPage';
import { HomePage } from './pages/HomePage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { StorePage } from './pages/StorePage';
import { SupportPage } from './pages/SupportPage';
import { TournamentsPage } from './pages/TournamentsPage';
import { WheelPage } from './pages/WheelPage';
import { CartItem, InfoModalState, LockerItem, PageRoute, TicketItem } from './types';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'store',
  'downloads',
  'tournaments',
  'leaderboard',
  'wheel',
  'support',
  'profile',
];

function parseHashRoute(): PageRoute {
  const hashRoute = window.location.hash.replace(/^#\\/?/, '').split('/')[0].toLowerCase();
  if (VALID_ROUTES.includes(hashRoute as PageRoute)) {
    return hashRoute as PageRoute;
  }

  // GitHub Pages serves 404.html for direct paths. That page stores the
  // requested route before returning to the app's project root.
  try {
    const redirectedPath = sessionStorage.getItem('moein-gh-pages-path');
    if (redirectedPath !== null) {
      sessionStorage.removeItem('moein-gh-pages-path');
      const redirectedRoute = redirectedPath.replace(/^\\/+/, '').split('/')[0].toLowerCase();
      if (VALID_ROUTES.includes(redirectedRoute as PageRoute)) {
        return redirectedRoute as PageRoute;
      }
    }
  } catch {
    // Storage can be unavailable; fall back to the home page.
  }

  return 'home';
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseHashRoute());
  const [onlineCount, setOnlineCount] = useState(218542);
  const [modal, setModal] = useState<InfoModalState>({ open: false, tag: '', title: '', body: '' });

  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>('moein_cart_v1', [
      {
        id: 'cyber-wings',
        name: 'بال‌های اژدهای سایبری',
        category: 'بال‌ها',
        price: 12.5,
        image: STITCH_IMAGES.storeWingsCyber,
        qty: 1,
      },
    ])
  );

  const [tickets, setTickets] = useState<TicketItem[]>(() =>
    loadFromStorage<TicketItem[]>('moein_tickets_v1', INITIAL_TICKETS)
  );

  const [lockerItems, setLockerItems] = useState<LockerItem[]>(() =>
    loadFromStorage<LockerItem[]>('moein_locker_v1', INITIAL_LOCKER_ITEMS)
  );

  useEffect(() => {
    try {
      localStorage.setItem('moein_cart_v1', JSON.stringify(cart));
    } catch {
      // ignore storage errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('moein_tickets_v1', JSON.stringify(tickets));
    } catch {
      // ignore storage errors
    }
  }, [tickets]);

  useEffect(() => {
    try {
      localStorage.setItem('moein_locker_v1', JSON.stringify(lockerItems));
    } catch {
      // ignore storage errors
    }
  }, [lockerItems]);

  useEffect(() => {
    const onHashChange = () => setCurrentPage(parseHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnlineCount((prev) => {
        const delta = Math.floor(Math.random() * 19) - 9;
        return Math.max(218100, prev + delta);
      });
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  const showInfo = useCallback((tag: string, title: string, body: string) => {
    setModal({ open: true, tag, title, body });
  }, []);

  const closeModal = useCallback(() => {
    setModal((prev) => ({ ...prev, open: false }));
  }, []);

  const navigate = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    window.location.hash = page === 'home' ? '' : `#/${page}`;
    if (sectionId && sectionId !== 'top') {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleAddToCart = useCallback((item: Omit<CartItem, 'qty'>) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleSubmitTicket = useCallback((ticket: Omit<TicketItem, 'id' | 'status' | 'timeAgo'>) => {
    const created: TicketItem = {
      ...ticket,
      id: `#LC-${Math.floor(Math.random() * 900) + 8500}`,
      status: 'جدید',
      timeAgo: 'همین الان',
    };
    setTickets((prev) => [created, ...prev]);
    return created;
  }, []);

  const handleToggleEquip = useCallback((id: string) => {
    setLockerItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, equipped: !item.equipped } : item))
    );
  }, []);

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden pb-20 lg:pb-0">
      <Navbar currentPage={currentPage} onlineCount={onlineCount} onNavigate={navigate} />

      {currentPage === 'home' && <HomePage onNavigate={navigate} onShowInfo={showInfo} />}
      {currentPage === 'store' && (
        <StorePage
          cart={cart}
          onAddToCart={handleAddToCart}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onShowInfo={showInfo}
        />
      )}
      {currentPage === 'downloads' && <DownloadsPage onShowInfo={showInfo} />}
      {currentPage === 'tournaments' && <TournamentsPage onShowInfo={showInfo} />}
      {currentPage === 'leaderboard' && <LeaderboardPage />}
      {currentPage === 'wheel' && <WheelPage onShowInfo={showInfo} />}
      {currentPage === 'support' && (
        <SupportPage tickets={tickets} onSubmitTicket={handleSubmitTicket} onShowInfo={showInfo} />
      )}
      {currentPage === 'profile' && (
        <ProfilePage
          lockerItems={lockerItems}
          tickets={tickets}
          onToggleEquip={handleToggleEquip}
          onNavigate={navigate}
          onShowInfo={showInfo}
        />
      )}

      <Footer onNavigate={navigate} onShowInfo={showInfo} />
      <FloatingWidgets currentPage={currentPage} onlineCount={onlineCount} onNavigate={navigate} />
      <InfoModal modal={modal} onClose={closeModal} />
    </div>
  );
}
