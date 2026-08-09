import React, { useState, useEffect } from 'react';
import { PageView, Fragrance, CartItem } from './types';
import { FRAGRANCES } from './data/products';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuickViewModal } from './components/QuickViewModal';
import { ScentQuizModal } from './components/ScentQuizModal';
import { CartDrawer } from './components/CartDrawer';
import { WishlistDrawer } from './components/WishlistDrawer';
import { SearchModal } from './components/SearchModal';

// Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { SubscriptionPage } from './pages/SubscriptionPage';
import { SubscriptionDashboard } from './pages/SubscriptionDashboard';
import { GiftsPage } from './pages/GiftsPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { AccountPage } from './pages/AccountPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { AboutPage } from './pages/AboutPage';
import { FAQPage } from './pages/FAQPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [selectedFragrance, setSelectedFragrance] = useState<Fragrance>(FRAGRANCES[0]);

  // Drawer / Modal States
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quickViewFragrance, setQuickViewFragrance] = useState<Fragrance | null>(null);

  // Cart State (Persisted in localStorage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('s1_cart');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    // Default initial cart demo item
    return [
      {
        id: 'cart-1',
        fragranceId: 'midnight-veil',
        purchaseType: 'subscription',
        quantity: 1,
        price: 19
      }
    ];
  });

  // Wishlist State (Persisted)
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('s1_wishlist');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return ['silver-cedar', 'midnight-veil'];
  });

  // Sync state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('s1_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('s1_wishlist', JSON.stringify(wishlistIds));
    } catch (e) {
      console.error(e);
    }
  }, [wishlistIds]);

  // Scroll to top on page navigation
  const navigateToPage = (page: PageView) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Product Selection handler
  const handleSelectProduct = (fragrance: Fragrance) => {
    setSelectedFragrance(fragrance);
    navigateToPage('pdp');
  };

  // Cart actions
  const handleAddToCart = (fragrance: Fragrance, purchaseType: 'one-time' | 'subscription') => {
    const existingIndex = cart.findIndex(
      (item) => item.fragranceId === fragrance.id && item.purchaseType === purchaseType
    );

    const price = purchaseType === 'subscription' ? 19 : fragrance.priceFullSize;

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      setCart(updated);
    } else {
      const newItem: CartItem = {
        id: `cart-${Date.now()}`,
        fragranceId: fragrance.id,
        purchaseType,
        size: purchaseType === 'subscription' ? '8 mL Subscription' : '50 mL',
        quantity: 1,
        price
      };
      setCart([...cart, newItem]);
    }

    setCartOpen(true);
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === itemId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart(cart.filter((item) => item.id !== itemId));
  };

  // Wishlist actions
  const handleToggleWishlist = (fragranceId: string) => {
    if (wishlistIds.includes(fragranceId)) {
      setWishlistIds(wishlistIds.filter((id) => id !== fragranceId));
    } else {
      setWishlistIds([...wishlistIds, fragranceId]);
    }
  };

  // Total cart count
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-black text-neutral-100 font-sans selection:bg-white selection:text-black flex flex-col justify-between">
      {/* GLOBAL HEADER */}
      <Header
        activePage={activePage}
        setActivePage={navigateToPage}
        cartCount={cartItemCount}
        wishlistCount={wishlistIds.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenQuiz={() => setQuizOpen(true)}
      />

      {/* PAGE ROUTING CONTENT */}
      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            setActivePage={navigateToPage}
            onSelectProduct={handleSelectProduct}
            onQuickView={(f) => setQuickViewFragrance(f)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
            onOpenQuiz={() => setQuizOpen(true)}
          />
        )}

        {activePage === 'shop' && (
          <ShopPage
            setActivePage={navigateToPage}
            onSelectProduct={handleSelectProduct}
            onQuickView={(f) => setQuickViewFragrance(f)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
          />
        )}

        {activePage === 'collections' && (
          <CollectionsPage
            setActivePage={navigateToPage}
            onSelectProduct={handleSelectProduct}
            onQuickView={(f) => setQuickViewFragrance(f)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistIds}
          />
        )}

        {activePage === 'pdp' && (
          <ProductDetailPage
            fragrance={selectedFragrance}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={wishlistIds.includes(selectedFragrance.id)}
            onSelectProduct={handleSelectProduct}
            onQuickView={(f) => setQuickViewFragrance(f)}
            setActivePage={navigateToPage}
          />
        )}

        {activePage === 'subscription' && (
          <SubscriptionPage
            setActivePage={navigateToPage}
            onOpenQuiz={() => setQuizOpen(true)}
          />
        )}

        {activePage === 'subscription-dashboard' && (
          <SubscriptionDashboard
            setActivePage={navigateToPage}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activePage === 'gifts' && (
          <GiftsPage
            setActivePage={navigateToPage}
            onNavigateToCheckout={() => navigateToPage('checkout')}
          />
        )}

        {activePage === 'checkout' && (
          <CheckoutPage
            cart={cart}
            onCompleteOrder={() => {
              setCart([]);
              navigateToPage('order-confirmation');
            }}
            setActivePage={navigateToPage}
          />
        )}

        {activePage === 'order-confirmation' && (
          <OrderConfirmationPage setActivePage={navigateToPage} />
        )}

        {activePage === 'account' && (
          <AccountPage
            setActivePage={navigateToPage}
            onOpenQuiz={() => setQuizOpen(true)}
          />
        )}

        {activePage === 'reviews' && (
          <ReviewsPage setActivePage={navigateToPage} />
        )}

        {activePage === 'about' && (
          <AboutPage
            setActivePage={navigateToPage}
            onOpenQuiz={() => setQuizOpen(true)}
          />
        )}

        {activePage === 'faq' && <FAQPage />}

        {activePage === 'contact' && <ContactPage />}

        {activePage === 'policy' && <PolicyPage />}
      </main>

      {/* GLOBAL FOOTER */}
      <Footer setActivePage={navigateToPage} />

      {/* GLOBAL MODALS & DRAWERS */}
      <QuickViewModal
        fragrance={quickViewFragrance}
        onClose={() => setQuickViewFragrance(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={quickViewFragrance ? wishlistIds.includes(quickViewFragrance.id) : false}
        onSelectProduct={handleSelectProduct}
      />

      <ScentQuizModal
        isOpen={quizOpen}
        onClose={() => setQuizOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={() => {
          setCartOpen(false);
          navigateToPage('checkout');
        }}
        onSelectProduct={handleSelectProduct}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        wishlistIds={wishlistIds}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
        onSelectProduct={handleSelectProduct}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
      />
    </div>
  );
}
