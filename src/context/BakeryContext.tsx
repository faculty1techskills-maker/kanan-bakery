import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  BAKERY_IMAGES,
  BakeryOrder,
  BakeryProduct,
  CartItem,
  ContactMessage,
  CustomCakeEnquiry,
  HomeFilterCategory,
  INITIAL_ENQUIRIES,
  INITIAL_ORDERS,
  INITIAL_PRODUCTS,
  MenuCategory,
  OrderStatus,
  RoutePath,
} from '../data/bakeryData';

interface AddProductInput {
  name: string;
  price: number;
  category?: MenuCategory;
  description?: string;
}

interface AddEnquiryInput {
  customerName: string;
  phone: string;
  occasion: string;
  flavour: string;
  weight: string;
  notes: string;
}

interface BakeryContextValue {
  route: RoutePath;
  navigate: (path: RoutePath, options?: { hash?: string; menuFilter?: MenuCategory | 'All'; homeFilter?: HomeFilterCategory }) => void;
  homeFilter: HomeFilterCategory;
  setHomeFilter: (filter: HomeFilterCategory) => void;
  menuFilter: MenuCategory | 'All';
  setMenuFilter: (filter: MenuCategory | 'All') => void;
  products: BakeryProduct[];
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCustomCakeModalOpen: boolean;
  setIsCustomCakeModalOpen: (open: boolean) => void;
  addToCart: (product: { id: string; name: string; price: number; image: string }) => void;
  incrementCartItem: (productId: string) => void;
  decrementCartItem: (productId: string) => void;
  clearCart: () => void;
  placeWhatsAppOrder: (customerName?: string) => void;
  orders: BakeryOrder[];
  advanceOrderStatus: (orderId: string) => void;
  toggleProductStock: (productId: string) => void;
  addProduct: (input: AddProductInput) => void;
  enquiries: CustomCakeEnquiry[];
  submitCakeEnquiry: (input: AddEnquiryInput) => void;
  updateEnquiryStatus: (id: string, status: 'Accepted' | 'Quoted') => void;
  contactMessages: ContactMessage[];
  submitContactMessage: (name: string, phone: string, message: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const BakeryContext = createContext<BakeryContextValue | null>(null);

const STORAGE_KEY = 'kanan_bakery_state_v1';

function normalizeRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/menu' || clean === '/cakes' || clean === '/about' || clean === '/contact' || clean === '/admin') {
    return clean;
  }
  return '/';
}

interface PersistedState {
  products: BakeryProduct[];
  cart: CartItem[];
  orders: BakeryOrder[];
  enquiries: CustomCakeEnquiry[];
  contactMessages: ContactMessage[];
}

function loadPersistedState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        products: INITIAL_PRODUCTS,
        cart: [],
        orders: INITIAL_ORDERS,
        enquiries: INITIAL_ENQUIRIES,
        contactMessages: [],
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      products: Array.isArray(parsed.products) && parsed.products.length > 0 ? parsed.products : INITIAL_PRODUCTS,
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      orders: Array.isArray(parsed.orders) && parsed.orders.length > 0 ? parsed.orders : INITIAL_ORDERS,
      enquiries: Array.isArray(parsed.enquiries) && parsed.enquiries.length > 0 ? parsed.enquiries : INITIAL_ENQUIRIES,
      contactMessages: Array.isArray(parsed.contactMessages) ? parsed.contactMessages : [],
    };
  } catch {
    return {
      products: INITIAL_PRODUCTS,
      cart: [],
      orders: INITIAL_ORDERS,
      enquiries: INITIAL_ENQUIRIES,
      contactMessages: [],
    };
  }
}

export function BakeryProvider({ children }: { children: React.ReactNode }) {
  const [initialState] = useState<PersistedState>(loadPersistedState);
  const [route, setRoute] = useState<RoutePath>(() => normalizeRoute(window.location.pathname));
  const [homeFilter, setHomeFilter] = useState<HomeFilterCategory>('All');
  const [menuFilter, setMenuFilter] = useState<MenuCategory | 'All'>('All');

  const [products, setProducts] = useState<BakeryProduct[]>(initialState.products);
  const [cart, setCart] = useState<CartItem[]>(initialState.cart);
  const [orders, setOrders] = useState<BakeryOrder[]>(initialState.orders);
  const [enquiries, setEnquiries] = useState<CustomCakeEnquiry[]>(initialState.enquiries);
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(initialState.contactMessages);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCustomCakeModalOpen, setIsCustomCakeModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          products,
          cart,
          orders,
          enquiries,
          contactMessages,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [products, cart, orders, enquiries, contactMessages]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const titles: Record<RoutePath, string> = {
      '/': 'Kanan Bakery — Freshly Baked Happiness, Every Day! | Bharuch',
      '/menu': 'Our Menu — Kanan Bakery | Bharuch',
      '/cakes': 'Celebration & Custom Cakes — Kanan Bakery | Bharuch',
      '/about': 'About Us — Kanan Bakery | Bharuch',
      '/contact': 'Contact & Visit Us — Kanan Bakery | Bharuch',
      '/admin': 'Kanan Bakery — Admin Panel',
    };
    document.title = titles[route];
  }, [route]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const navigate = useCallback(
    (
      path: RoutePath,
      options?: { hash?: string; menuFilter?: MenuCategory | 'All'; homeFilter?: HomeFilterCategory }
    ) => {
      if (options?.menuFilter) {
        setMenuFilter(options.menuFilter);
      }
      if (options?.homeFilter) {
        setHomeFilter(options.homeFilter);
      }

      if (window.location.pathname !== path) {
        window.history.pushState({}, '', path + (options?.hash ? `#${options.hash}` : ''));
        setRoute(path);
      }

      window.setTimeout(() => {
        if (options?.hash) {
          const el = document.getElementById(options.hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 40);
    },
    []
  );

  const addToCart = useCallback(
    (product: { id: string; name: string; price: number; image: string }) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          return prev.map((item) =>
            item.productId === product.id ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            qty: 1,
          },
        ];
      });
      showToast(`${product.name} added to your basket!`);
    },
    [showToast]
  );

  const incrementCartItem = useCallback((productId: string) => {
    setCart((prev) =>
      prev.map((item) => (item.productId === productId ? { ...item, qty: item.qty + 1 } : item))
    );
  }, []);

  const decrementCartItem = useCallback((productId: string) => {
    setCart((prev) =>
      prev
        .map((item) => (item.productId === productId ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const placeWhatsAppOrder = useCallback(
    (customerName = 'Walk-in / WhatsApp Customer') => {
      if (cart.length === 0) {
        showToast('Add a treat to your basket first!');
        return;
      }
      const nextNum = 1043 + orders.length - INITIAL_ORDERS.length;
      const itemsSummary = cart.map((i) => `${i.qty > 1 ? `${i.qty}x ` : ''}${i.name}`).join(', ');
      const newOrder: BakeryOrder = {
        id: `KB-${nextNum}`,
        customer: customerName,
        items: itemsSummary,
        total: cartTotal,
        status: 'New',
        createdAt: 'Just now',
      };
      setOrders((prev) => [newOrder, ...prev]);
      setCart([]);
      setIsCartOpen(false);
      showToast(`WhatsApp order #${newOrder.id} prepared & sent to bakery queue!`);
    },
    [cart, cartTotal, orders.length, showToast]
  );

  const advanceOrderStatus = useCallback(
    (orderId: string) => {
      const nextMap: Record<OrderStatus, OrderStatus> = {
        New: 'Baking',
        Baking: 'Ready',
        Ready: 'Delivered',
        Delivered: 'Delivered',
      };
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: nextMap[order.status] } : order
        )
      );
      showToast('Order status updated!');
    },
    [showToast]
  );

  const toggleProductStock = useCallback(
    (productId: string) => {
      setProducts((prev) =>
        prev.map((prod) => (prod.id === productId ? { ...prod, inStock: !prod.inStock } : prod))
      );
      showToast('Stock status updated!');
    },
    [showToast]
  );

  const addProduct = useCallback(
    (input: AddProductInput) => {
      const cleanName = input.name.trim();
      if (!cleanName || !Number.isFinite(input.price) || input.price <= 0) return;
      const newProd: BakeryProduct = {
        id: `prod-${Date.now()}`,
        name: cleanName,
        price: Math.round(input.price),
        category: input.category || 'Birthday Cakes',
        homeFilter: 'Cakes',
        description:
          input.description?.trim() || 'Freshly baked daily in our Bharuch kitchen.',
        image: BAKERY_IMAGES.celebrationCake,
        alt: cleanName,
        badge: 'Fresh Batch',
        inStock: true,
        showInQuickStock: true,
      };
      setProducts((prev) => [newProd, ...prev]);
      showToast('New bakery item added!');
    },
    [showToast]
  );

  const submitCakeEnquiry = useCallback(
    (input: AddEnquiryInput) => {
      const newEnquiry: CustomCakeEnquiry = {
        id: `enq-${Date.now()}`,
        customerName: input.customerName.trim(),
        phone: input.phone.trim() || '+91 98XXX XXXXX',
        occasion: input.occasion,
        flavour: input.flavour,
        weight: input.weight,
        notes: input.notes.trim(),
        status: 'Pending',
        summaryBadge: input.weight,
        summaryLine: `${input.occasion} • ${input.flavour}${input.notes ? ` • ${input.notes.trim()}` : ''}`,
      };
      setEnquiries((prev) => [newEnquiry, ...prev]);
      showToast('Custom cake enquiry received!');
    },
    [showToast]
  );

  const updateEnquiryStatus = useCallback(
    (id: string, status: 'Accepted' | 'Quoted') => {
      setEnquiries((prev) =>
        prev.map((e) => (e.id === id ? { ...e, status } : e))
      );
      showToast(
        status === 'Accepted'
          ? 'Custom cake order accepted!'
          : 'WhatsApp quote prepared (placeholder)!'
      );
    },
    [showToast]
  );

  const submitContactMessage = useCallback(
    (name: string, phone: string, message: string) => {
      const entry: ContactMessage = {
        id: `msg-${Date.now()}`,
        name: name.trim(),
        phone: phone.trim(),
        message: message.trim(),
        createdAt: 'Just now',
      };
      setContactMessages((prev) => [entry, ...prev]);
      showToast('Thank you! Your message has been received.');
    },
    [showToast]
  );

  return (
    <BakeryContext.Provider
      value={{
        route,
        navigate,
        homeFilter,
        setHomeFilter,
        menuFilter,
        setMenuFilter,
        products,
        cart,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen,
        isCustomCakeModalOpen,
        setIsCustomCakeModalOpen,
        addToCart,
        incrementCartItem,
        decrementCartItem,
        clearCart,
        placeWhatsAppOrder,
        orders,
        advanceOrderStatus,
        toggleProductStock,
        addProduct,
        enquiries,
        submitCakeEnquiry,
        updateEnquiryStatus,
        contactMessages,
        submitContactMessage,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </BakeryContext.Provider>
  );
}

export function useBakery() {
  const ctx = useContext(BakeryContext);
  if (!ctx) {
    throw new Error('useBakery must be used inside BakeryProvider');
  }
  return ctx;
}
