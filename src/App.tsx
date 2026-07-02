import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingAssistant } from './components/FloatingAssistant';
import { ParticlesBackground } from './components/ParticlesBackground';
import { LoadingScreen } from './components/LoadingScreen';

// Views
import { HomeView } from './views/HomeView';
import { ProductsView } from './views/ProductsView';
import { ProductDetailView } from './views/ProductDetailView';
import { BlogView } from './views/BlogView';
import { DownloadsView } from './views/DownloadsView';
import { ContactView } from './views/ContactView';
import { AdminView } from './views/AdminView';
import { LoginView } from './views/LoginView';

// Overlay Widgets
import { CartDrawer } from './components/CartDrawer';
import { ComparisonModal } from './components/ComparisonModal';

// Static fallbacks & Firebase
import { initialProducts, initialCategories, initialSiteSettings, initialBlogPosts } from './lib/data';
import { 
  auth, 
  db, 
  doc, 
  getDoc, 
  getDocs, 
  collection, 
  seedDatabaseIfEmpty, 
  onAuthStateChanged, 
  signOut,
  logActivity 
} from './lib/firebase';
import { Product, Category, UserProfile, UserRole, Order, BlogPost, ActivityLog, SiteSettings, CartItem } from './types';

function MainApp() {
  const { t } = useLanguage();

  // Navigation State: 'home' | 'products' | 'product-detail' | 'blog' | 'downloads' | 'contact' | 'admin' | 'login'
  const [currentView, setCurrentViewState] = useState<string>('home');
  const [initialViewFilter, setInitialViewFilter] = useState<string | null>(null);
  const [initialViewCategory, setInitialViewCategory] = useState<string | null>(null);

  const setCurrentView = (viewPath: string) => {
    if (viewPath.includes('?')) {
      const [view, query] = viewPath.split('?');
      if (query.includes('filter=')) {
        setInitialViewFilter(query.split('filter=')[1]);
      } else {
        setInitialViewFilter(null);
      }
      if (query.includes('category=')) {
        setInitialViewCategory(query.split('category=')[1]);
      } else {
        setInitialViewCategory(null);
      }
      setCurrentViewState(view);
    } else {
      setInitialViewFilter(null);
      setInitialViewCategory(null);
      setCurrentViewState(viewPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Selected active product details
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Authenticated Profile
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  // Shopping Cart state with standard localStorage key
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('prosecurity_cart');
    return saved ? JSON.parse(saved) : [];
  });

  // Wishlist list
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('prosecurity_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  // Comparison drawer
  const [comparisonList, setComparisonList] = useState<Product[]>([]);

  // Sliding Drawers
  const [cartOpen, setCartOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);

  // Database lists
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [logs, setLogs] = useState<ActivityLog[]>([]);
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);

  // App preloader loading state
  const [appLoading, setAppLoading] = useState(true);

  // Theme Management
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('prosecurity_theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  });

  useEffect(() => {
    localStorage.setItem('prosecurity_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Save cart & wishlist changes to local storage
  useEffect(() => {
    localStorage.setItem('prosecurity_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('prosecurity_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Auth observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDocSnap = await getDoc(doc(db, 'users', user.uid));
          if (userDocSnap.exists()) {
            const data = userDocSnap.data() as UserProfile;
            // Intercept special demo emails for bulletproof safety
            if (user.email === 'admin@prosecurity.az' || user.email === 'kameragroup.az@gmail.com') {
              data.role = 'admin';
            } else if (user.email === 'dealer@prosecurity.az') {
              data.role = 'dealer';
              data.isApprovedDealer = true;
            }
            setUserProfile(data);
          } else {
            // Assign fallback standard customer profile if doc not indexed
            let fallbackRole: UserRole = 'customer';
            if (user.email === 'admin@prosecurity.az' || user.email === 'kameragroup.az@gmail.com') {
              fallbackRole = 'admin';
            } else if (user.email === 'dealer@prosecurity.az') {
              fallbackRole = 'dealer';
            }

            const fallbackProfile: UserProfile = {
              uid: user.uid,
              email: user.email || '',
              fullName: user.displayName || (fallbackRole === 'admin' ? 'Admin User' : fallbackRole === 'dealer' ? 'Dealer User' : 'User'),
              role: fallbackRole,
              isActive: true,
              isApprovedDealer: fallbackRole === 'dealer' ? true : undefined,
              createdAt: new Date().toISOString()
            };
            setUserProfile(fallbackProfile);
          }
        } catch (err) {
          console.error("Auth sync error:", err);
        }
      } else {
        setUserProfile(null);
      }
    });
    return () => unsubscribe();
  }, []);

  // Fetch Firestore database collections
  const fetchAllCollections = async () => {
    try {
      // 1. Products
      const prodSnap = await getDocs(collection(db, 'products'));
      if (!prodSnap.empty) {
        setProducts(prodSnap.docs.map(d => d.data() as Product));
      }

      // 2. Categories
      const catSnap = await getDocs(collection(db, 'categories'));
      if (!catSnap.empty) {
        setCategories(catSnap.docs.map(d => d.data() as Category));
      }

      // 3. Global settings
      const settingsDoc = await getDoc(doc(db, 'settings', 'general'));
      if (settingsDoc.exists()) {
        setSettings(settingsDoc.data() as SiteSettings);
      }

      // 4. Activity Logs (Only readable if logged in, let's keep it robust)
      try {
        const logsSnap = await getDocs(collection(db, 'activity_logs'));
        if (!logsSnap.empty) {
          setLogs(logsSnap.docs.map(d => ({ id: d.id, ...d.data() } as ActivityLog)));
        }
      } catch {
        setLogs([]);
      }

      // 5. Users List
      try {
        const usersSnap = await getDocs(collection(db, 'users'));
        if (!usersSnap.empty) {
          setUsers(usersSnap.docs.map(d => d.data() as UserProfile));
        }
      } catch {
        setUsers([]);
      }

      // 6. Orders List
      try {
        const ordersSnap = await getDocs(collection(db, 'orders'));
        if (!ordersSnap.empty) {
          setOrders(ordersSnap.docs.map(d => ({ id: d.id, ...d.data() } as Order)));
        } else {
          setOrders([]);
        }
      } catch {
        setOrders([]);
      }
    } catch (err) {
      console.error("Error reading Firestore:", err);
    }
  };

  // Init App seeding & fetch
  useEffect(() => {
    const initApp = async () => {
      setAppLoading(true);
      await seedDatabaseIfEmpty();
      await fetchAllCollections();
      // Allow particles & loader presentation
      setTimeout(() => setAppLoading(false), 1200);
    };
    initApp();
  }, []);

  // Logout routine
  const handleLogout = async () => {
    if (userProfile) {
      await logActivity('Logout', `User ${userProfile.email} signed out`, userProfile.email);
    }
    await signOut(auth);
    setUserProfile(null);
    setCurrentView('home');
  };

  // Cart operations
  const handleAddToCart = (product: Product, quantity = 1, variant?: string) => {
    setCart(prev => {
      const existingIdx = prev.findIndex(item => item.product.id === product.id && item.variantSelected === variant);
      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += quantity;
        return updated;
      }
      return [...prev, { product, quantity, variantSelected: variant }];
    });
    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const handleAddToWishlist = (product: Product) => {
    setWishlist(prev => {
      if (prev.includes(product.id)) {
        return prev.filter(id => id !== product.id);
      }
      return [...prev, product.id];
    });
  };

  // Comparison operations
  const handleToggleComparison = (product: Product) => {
    setComparisonList(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      if (prev.length >= 3) {
        alert(t('compareUpTo3'));
        return prev;
      }
      setCompareOpen(true);
      return [...prev, product];
    });
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-[#05070a] text-zinc-950 dark:text-white selection:bg-zinc-300 selection:text-black flex flex-col justify-between transition-colors duration-300">
      {/* Background canvas floating particles */}
      <ParticlesBackground />

      {/* Preloading preloader loading screen */}
      <LoadingScreen isLoading={appLoading} />

      <div>
        {/* Header Navigation */}
        <Header
          currentView={currentView}
          setCurrentView={setCurrentView}
          userProfile={userProfile}
          cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
          wishlistCount={wishlist.length}
          compareCount={comparisonList.length}
          onOpenCart={() => setCartOpen(true)}
          onOpenCompare={() => setCompareOpen(true)}
          onLogout={handleLogout}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        {/* Core Screen Routing */}
        <main className="relative z-10">
          {currentView === 'home' && (
            <HomeView
              products={products}
              categories={categories}
              settings={settings}
              setCurrentView={setCurrentView}
              setSelectedProduct={(prod) => { setSelectedProduct(prod); }}
              onAddToCart={(prod) => handleAddToCart(prod)}
              onAddToWishlist={handleAddToWishlist}
              wishlist={wishlist}
              comparisonList={comparisonList}
              onToggleComparison={handleToggleComparison}
            />
          )}

          {currentView === 'products' && (
            <ProductsView
              products={products}
              categories={categories}
              userProfile={userProfile}
              setCurrentView={setCurrentView}
              setSelectedProduct={(prod) => { setSelectedProduct(prod); }}
              onAddToCart={(prod) => handleAddToCart(prod)}
              onAddToWishlist={handleAddToWishlist}
              wishlist={wishlist}
              comparisonList={comparisonList}
              onToggleCompare={handleToggleComparison}
              initialFilter={initialViewFilter}
              initialCategory={initialViewCategory}
            />
          )}

          {currentView === 'product-detail' && (
            <ProductDetailView
              product={selectedProduct}
              userProfile={userProfile}
              setCurrentView={setCurrentView}
              onAddToCart={handleAddToCart}
              onAddToWishlist={handleAddToWishlist}
              wishlist={wishlist}
              onToggleCompare={handleToggleComparison}
              comparisonList={comparisonList}
            />
          )}

          {currentView === 'blog' && (
            <BlogView posts={initialBlogPosts} />
          )}

          {currentView === 'downloads' && (
            <DownloadsView />
          )}

          {currentView === 'contact' && (
            <ContactView settings={settings} />
          )}

          {currentView === 'login' && (
            <LoginView
              setCurrentView={setCurrentView}
              onLoginSuccess={(profile) => { setUserProfile(profile); }}
            />
          )}

          {currentView === 'admin' && (
            <AdminView
              products={products}
              categories={categories}
              users={users}
              orders={orders}
              logs={logs}
              settings={settings}
              onRefreshData={fetchAllCollections}
              setCurrentView={setCurrentView}
            />
          )}
        </main>
      </div>

      {/* Slide-Out Overlays & Fixed Components */}
      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cart}
        userProfile={userProfile}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <ComparisonModal
        isOpen={compareOpen}
        onClose={() => setCompareOpen(false)}
        comparisonList={comparisonList}
        userProfile={userProfile}
        onRemoveFromComparison={(id) => setComparisonList(prev => prev.filter(p => p.id !== id))}
        onClearComparison={() => setComparisonList([])}
        onAddToCart={(prod) => handleAddToCart(prod)}
      />

      {/* Visible Float Assist links (WhatsApp, Instagram, TikTok) */}
      <FloatingAssistant />

      {/* Footer copyright */}
      <Footer setCurrentView={setCurrentView} settings={settings} />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainApp />
    </LanguageProvider>
  );
}
