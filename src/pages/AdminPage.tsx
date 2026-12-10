import { FormEvent, useState } from 'react';
import { BakeryImage } from '../components/BakeryImage';
import { useBakery } from '../context/BakeryContext';
import { BAKERY_IMAGES, INITIAL_ORDERS, MenuCategory, OrderStatus } from '../data/bakeryData';

type AdminTab = 'overview' | 'orders' | 'products' | 'cakes';

const TAB_TITLES: Record<AdminTab, string> = {
  overview: 'Bakery Overview',
  orders: 'Live Order Queue',
  products: 'Menu & Daily Stock',
  cakes: 'Custom Cake Enquiries',
};

const ORDER_STATUS_FILTERS: ('All' | Exclude<OrderStatus, 'Delivered'>)[] = [
  'All',
  'New',
  'Baking',
  'Ready',
];

export function AdminPage() {
  const {
    navigate,
    orders,
    advanceOrderStatus,
    products,
    toggleProductStock,
    addProduct,
    enquiries,
    updateEnquiryStatus,
  } = useBakery();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [statusFilter, setStatusFilter] = useState<'All' | Exclude<OrderStatus, 'Delivered'>>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);

  const [newProdName, setNewProdName] = useState('');
  const [newProdPrice, setNewProdPrice] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<MenuCategory>('Birthday Cakes');

  const query = searchQuery.trim().toLowerCase();

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const searchTarget = `${order.id} ${order.customer} ${order.items}`.toLowerCase();
    const matchesSearch = !query || searchTarget.includes(query);
    return matchesStatus && matchesSearch;
  });

  const stockItems = products.filter((p) => p.showInQuickStock || !p.inStock);
  const lowStockItems = products.filter((p) => !p.inStock);

  const extraOrdersCount = Math.max(0, orders.length - INITIAL_ORDERS.length);
  const extraRevenue = orders
    .slice(0, extraOrdersCount)
    .reduce((sum, o) => sum + o.total, 0);
  const todayOrdersTotal = 28 + extraOrdersCount;
  const todayRevenueTotal = 14850 + extraRevenue;
  const customCakesDue = 3 + enquiries.length;
  const lowStockCount = lowStockItems.length;
  const lowStockNames =
    lowStockItems.length > 0
      ? lowStockItems.map((i) => i.name.replace(' Pastry', '')).slice(0, 3).join(', ')
      : 'All items in stock';

  const handleAddProduct = (e: FormEvent) => {
    e.preventDefault();
    const parsedPrice = Number(newProdPrice);
    if (!newProdName.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) return;
    addProduct({
      name: newProdName,
      price: parsedPrice,
      category: newProdCategory,
    });
    setNewProdName('');
    setNewProdPrice('');
    setAddModalOpen(false);
  };

  const selectTab = (tab: AdminTab, sectionId?: string) => {
    setActiveTab(tab);
    setMobileDrawerOpen(false);
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  const getStatusBadgeClasses = (status: OrderStatus) => {
    switch (status) {
      case 'New':
        return 'bg-tertiary-container text-on-tertiary-container';
      case 'Baking':
        return 'bg-secondary-container text-on-secondary-container';
      case 'Ready':
        return 'bg-pastel-mint text-on-surface';
      case 'Delivered':
        return 'bg-surface-container text-outline';
    }
  };

  const getActionLabel = (status: OrderStatus) => {
    switch (status) {
      case 'New':
        return 'Start Baking';
      case 'Baking':
        return 'Mark Ready';
      case 'Ready':
        return 'Complete';
      case 'Delivered':
        return 'Done';
    }
  };

  return (
    <div className="min-h-screen flex bg-surface">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:justify-between w-64 shrink-0 min-h-screen bg-deep-cocoa text-on-primary p-5 border-r border-primary">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="bg-surface-container-lowest rounded-md p-1.5 shrink-0 shadow-sm">
              <BakeryImage
                src={BAKERY_IMAGES.logo}
                alt="Kanan Bakery logo"
                className="h-10 w-10 object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-title text-title-md text-on-primary leading-tight">
                Kanan Bakery
              </span>
              <span className="font-label text-label-sm text-secondary">Admin Panel</span>
            </div>
          </div>

          <nav aria-label="Admin navigation" className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => selectTab('overview')}
              className={`w-full flex items-center gap-3 rounded-full px-4 py-2.5 font-label text-label-lg transition-colors duration-150 cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-secondary text-on-secondary shadow-sm'
                  : 'text-secondary-container hover:bg-primary hover:text-on-primary'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                dashboard
              </span>
              <span>Dashboard</span>
            </button>

            <button
              type="button"
              onClick={() => selectTab('orders', 'orders-panel')}
              className={`w-full flex items-center gap-3 rounded-full px-4 py-2.5 font-label text-label-lg transition-colors duration-150 cursor-pointer ${
                activeTab === 'orders'
                  ? 'bg-secondary text-on-secondary shadow-sm'
                  : 'text-secondary-container hover:bg-primary hover:text-on-primary'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                receipt_long
              </span>
              <span>Live Orders</span>
            </button>

            <button
              type="button"
              onClick={() => selectTab('products', 'products-panel')}
              className={`w-full flex items-center gap-3 rounded-full px-4 py-2.5 font-label text-label-lg transition-colors duration-150 cursor-pointer ${
                activeTab === 'products'
                  ? 'bg-secondary text-on-secondary shadow-sm'
                  : 'text-secondary-container hover:bg-primary hover:text-on-primary'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                bakery_dining
              </span>
              <span>Menu &amp; Stock</span>
            </button>

            <button
              type="button"
              onClick={() => selectTab('cakes', 'cakes-panel')}
              className={`w-full flex items-center gap-3 rounded-full px-4 py-2.5 font-label text-label-lg transition-colors duration-150 cursor-pointer ${
                activeTab === 'cakes'
                  ? 'bg-secondary text-on-secondary shadow-sm'
                  : 'text-secondary-container hover:bg-primary hover:text-on-primary'
              }`}
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                cake
              </span>
              <span>Custom Cakes</span>
            </button>
          </nav>
        </div>

        {/* Bottom Store Status */}
        <div className="bg-primary rounded-lg p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <span className="font-label text-label-md text-on-primary">Bharuch Store</span>
            <span className="rounded-full bg-secondary text-on-secondary px-2.5 py-0.5 font-label text-label-sm">
              Open
            </span>
          </div>
          <p className="font-body text-body-sm text-secondary-container">8:00 AM – 10:00 PM</p>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 font-label text-label-sm text-secondary hover:underline pt-1 cursor-pointer"
          >
            <span>View Storefront</span>
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              open_in_new
            </span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Admin Header */}
        <header className="sticky top-0 z-20 bg-surface-container-lowest border-b border-outline-variant px-4 sm:px-6 lg:px-8 py-4 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(true)}
                aria-label="Open menu"
                className="lg:hidden w-10 h-10 rounded-full bg-surface-container text-primary inline-flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  menu
                </span>
              </button>
              <div>
                <h1 className="font-headline text-headline-lg-mobile md:text-headline-md text-primary leading-tight">
                  {TAB_TITLES[activeTab]}
                </h1>
                <p className="font-body text-body-sm text-outline">
                  Sample dashboard metrics &amp; orders for Kanan Bakery, Bharuch
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <label className="hidden sm:block w-64">
                <span className="sr-only">Search orders or products</span>
                <div className="relative flex items-center">
                  <span
                    aria-hidden="true"
                    className="material-symbols-outlined text-outline absolute left-3.5 pointer-events-none"
                  >
                    search
                  </span>
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search orders or items..."
                    className="w-full rounded-full bg-surface-container-low border border-outline-variant pl-10 pr-4 py-2 text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-secondary/40"
                  />
                </div>
              </label>

              <button
                type="button"
                onClick={() => setAddModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-secondary text-on-secondary px-4 py-2.5 font-label text-label-md shadow-sm hover:bg-primary hover:text-on-primary transition-colors duration-150 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  add
                </span>
                <span>Add Product</span>
              </button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 pb-24 flex flex-col gap-6">
          {/* KPI Summary Row */}
          <section aria-label="Key bakery metrics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
            <article className="bg-pastel-yellow text-on-surface rounded-lg p-5 shadow-sm border border-outline-variant flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-primary">Today&apos;s Orders</span>
                <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                  shopping_bag
                </span>
              </div>
              <p className="font-display text-headline-lg text-deep-cocoa tabular-nums">
                {todayOrdersTotal}
              </p>
              <span className="font-body text-body-sm text-on-surface-variant">
                +{6 + extraOrdersCount} compared to yesterday
              </span>
            </article>

            <article className="bg-pastel-mint text-on-surface rounded-lg p-5 shadow-sm border border-outline-variant flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-primary">Today&apos;s Revenue</span>
                <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                  payments
                </span>
              </div>
              <p className="font-display text-headline-lg text-deep-cocoa tabular-nums">
                ₹{todayRevenueTotal.toLocaleString('en-IN')}
              </p>
              <span className="font-body text-body-sm text-on-surface-variant">
                Sample placeholder total
              </span>
            </article>

            <article className="bg-pastel-pink text-on-surface rounded-lg p-5 shadow-sm border border-outline-variant flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-primary">Custom Cakes Due</span>
                <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                  cake
                </span>
              </div>
              <p className="font-display text-headline-lg text-deep-cocoa tabular-nums">
                {customCakesDue}
              </p>
              <span className="font-body text-body-sm text-on-surface-variant">
                2 pickups scheduled today
              </span>
            </article>

            <article className="bg-pastel-peach text-on-surface rounded-lg p-5 shadow-sm border border-outline-variant flex flex-col justify-between gap-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-primary">Low Stock Alerts</span>
                <span className="material-symbols-outlined text-primary text-title-lg" aria-hidden="true">
                  inventory_2
                </span>
              </div>
              <p className="font-display text-headline-lg text-deep-cocoa tabular-nums">
                {lowStockCount}
              </p>
              <span className="font-body text-body-sm text-on-surface-variant truncate">
                {lowStockNames}
              </span>
            </article>
          </section>

          {/* Main Grid: Orders Table + Custom Cakes & Stock */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            {/* Live Orders Queue */}
            <section
              id="orders-panel"
              aria-label="Live bakery orders"
              className="xl:col-span-8 bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-title text-title-lg text-primary">
                    Recent &amp; Active Orders
                  </h2>
                  <p className="font-body text-body-sm text-outline">
                    Click status action to move an order forward
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {ORDER_STATUS_FILTERS.map((st) => {
                    const active = statusFilter === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        className={`rounded-full px-3.5 py-1.5 font-label text-label-sm transition-colors cursor-pointer ${
                          active
                            ? 'bg-deep-cocoa text-on-primary'
                            : 'bg-surface-container text-primary hover:bg-surface-container-high'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-outline-variant text-outline font-label text-label-sm">
                      <th className="py-3 pr-4">Order ID</th>
                      <th className="py-3 pr-4">Customer</th>
                      <th className="py-3 pr-4">Items</th>
                      <th className="py-3 pr-4">Total</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-outline-variant/60 text-body-sm">
                    {filteredOrders.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-outline">
                          No orders match the current filter.
                        </td>
                      </tr>
                    ) : (
                      filteredOrders.map((order) => (
                        <tr key={order.id}>
                          <td className="py-3.5 pr-4 font-title text-title-md text-primary tabular-nums whitespace-nowrap">
                            #{order.id}
                          </td>
                          <td className="py-3.5 pr-4 font-label text-label-md text-on-surface whitespace-nowrap">
                            {order.customer}
                          </td>
                          <td className="py-3.5 pr-4 text-on-surface-variant">{order.items}</td>
                          <td className="py-3.5 pr-4 font-title text-title-md text-deep-cocoa tabular-nums whitespace-nowrap">
                            ₹{order.total}
                          </td>
                          <td className="py-3.5 pr-4">
                            <span
                              className={`inline-flex rounded-full px-3 py-1 font-label text-label-sm ${getStatusBadgeClasses(order.status)}`}
                            >
                              {order.status}
                            </span>
                          </td>
                          <td className="py-3.5 text-right">
                            <button
                              type="button"
                              disabled={order.status === 'Delivered'}
                              onClick={() => advanceOrderStatus(order.id)}
                              className={`rounded-full px-3 py-1.5 font-label text-label-sm transition-colors whitespace-nowrap ${
                                order.status === 'Ready'
                                  ? 'bg-deep-cocoa text-on-primary hover:bg-primary cursor-pointer'
                                  : order.status === 'Delivered'
                                  ? 'bg-deep-cocoa text-on-primary opacity-60 cursor-default'
                                  : 'bg-secondary text-on-secondary hover:bg-deep-cocoa hover:text-on-primary cursor-pointer'
                              }`}
                            >
                              {getActionLabel(order.status)}
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Right Column: Custom Cake Requests & Stock Toggles */}
            <div className="xl:col-span-4 flex flex-col gap-6">
              {/* Custom Cake Requests */}
              <section
                id="cakes-panel"
                aria-label="Custom cake requests"
                className="bg-deep-cocoa text-on-primary rounded-xl p-5 shadow-md flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-title text-title-lg text-on-primary">
                    Custom Cake Enquiries
                  </h2>
                  <span className="material-symbols-outlined text-secondary text-title-lg" aria-hidden="true">
                    cake
                  </span>
                </div>

                <div className="flex flex-col gap-3">
                  {enquiries.map((enq, idx) => (
                    <article
                      key={enq.id}
                      className="bg-surface-container-lowest text-on-surface rounded-lg p-3.5 flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-title text-title-md text-primary">
                          {enq.customerName}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-label text-label-sm ${
                            idx % 2 === 0
                              ? 'bg-pastel-pink text-on-surface'
                              : 'bg-pastel-yellow text-on-surface'
                          }`}
                        >
                          {enq.summaryBadge}
                        </span>
                      </div>
                      <p className="text-body-sm text-on-surface-variant">{enq.summaryLine}</p>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => updateEnquiryStatus(enq.id, 'Accepted')}
                          className={`flex-1 rounded-full py-1.5 font-label text-label-sm cursor-pointer transition-colors ${
                            enq.status === 'Accepted'
                              ? 'bg-success text-on-success'
                              : 'bg-secondary text-on-secondary hover:opacity-90'
                          }`}
                        >
                          {enq.status === 'Accepted' ? 'Accepted ✓' : 'Accept'}
                        </button>
                        <button
                          type="button"
                          onClick={() => updateEnquiryStatus(enq.id, 'Quoted')}
                          className={`flex-1 rounded-full py-1.5 font-label text-label-sm cursor-pointer transition-colors ${
                            enq.status === 'Quoted'
                              ? 'bg-deep-cocoa text-on-primary'
                              : 'bg-surface-container text-primary hover:bg-surface-container-high'
                          }`}
                        >
                          {enq.status === 'Quoted' ? 'Quote Sent' : 'Send Quote'}
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              {/* Quick Stock Availability */}
              <section
                id="products-panel"
                aria-label="Quick stock availability"
                className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant flex flex-col gap-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-title text-title-lg text-primary">Daily Stock Status</h2>
                  <span className="font-label text-label-sm text-outline shrink-0">
                    Tap to toggle
                  </span>
                </div>

                <div className="flex flex-col gap-2.5">
                  {stockItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-lg bg-surface-container-low border border-outline-variant"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <BakeryImage
                          src={item.image}
                          alt={item.alt}
                          className="w-10 h-10 rounded-md object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-label text-label-md text-primary truncate">
                            {item.name}
                          </p>
                          <p className="font-body text-body-sm text-outline tabular-nums">
                            ₹{item.price}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleProductStock(item.id)}
                        className={`shrink-0 rounded-full px-3 py-1 font-label text-label-sm cursor-pointer transition-colors ${
                          item.inStock
                            ? 'bg-pastel-mint text-on-surface'
                            : 'bg-tertiary-container text-on-tertiary-container'
                        }`}
                      >
                        {item.inStock ? 'In Stock' : 'Low Stock'}
                      </button>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Sidebar Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-40 bg-deep-cocoa/60 lg:hidden flex">
          <div className="w-64 bg-deep-cocoa text-on-primary p-5 flex flex-col justify-between min-h-screen">
            <div className="flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-secondary">Kanan Admin</span>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close navigation"
                  className="w-9 h-9 rounded-full bg-primary text-on-primary inline-flex items-center justify-center cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>
              <nav className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => selectTab('orders', 'orders-panel')}
                  className="text-left rounded-full bg-secondary text-on-secondary px-4 py-2.5 font-label text-label-lg cursor-pointer"
                >
                  Dashboard &amp; Orders
                </button>
                <button
                  type="button"
                  onClick={() => selectTab('products', 'products-panel')}
                  className="text-left rounded-full text-secondary-container px-4 py-2.5 font-label text-label-lg cursor-pointer"
                >
                  Stock Status
                </button>
                <button
                  type="button"
                  onClick={() => selectTab('cakes', 'cakes-panel')}
                  className="text-left rounded-full text-secondary-container px-4 py-2.5 font-label text-label-lg cursor-pointer"
                >
                  Custom Cakes
                </button>
              </nav>
            </div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-left font-label text-label-md text-secondary cursor-pointer"
            >
              Back to Website
            </button>
          </div>
        </div>
      )}

      {/* Add Product Modal */}
      {addModalOpen && (
        <div
          className="fixed inset-0 z-40 bg-deep-cocoa/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-product-title"
        >
          <div className="w-full max-w-md bg-surface-container-lowest text-on-surface rounded-xl p-6 shadow-xl flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-outline-variant pb-3">
              <h2 id="add-product-title" className="font-title text-title-lg text-primary">
                Add New Bakery Item
              </h2>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-surface-container text-primary inline-flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="flex flex-col gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">Product Name</span>
                <input
                  type="text"
                  required
                  value={newProdName}
                  onChange={(e) => setNewProdName(e.target.value)}
                  placeholder="e.g. Pineapple Cream Cake"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">Category</span>
                <select
                  value={newProdCategory}
                  onChange={(e) => setNewProdCategory(e.target.value as MenuCategory)}
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                >
                  <option value="Birthday Cakes">Birthday Cakes</option>
                  <option value="Pastries">Pastries</option>
                  <option value="Cupcakes">Cupcakes</option>
                  <option value="Cookies">Cookies</option>
                  <option value="Breads">Breads</option>
                  <option value="Puffs & Snacks">Puffs &amp; Snacks</option>
                  <option value="Chocolates & Desserts">Chocolates &amp; Desserts</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-md text-primary">Price (₹)</span>
                <input
                  type="number"
                  required
                  min={1}
                  value={newProdPrice}
                  onChange={(e) => setNewProdPrice(e.target.value)}
                  placeholder="450"
                  className="rounded-md bg-surface-container-low border border-outline-variant px-3 py-2 text-body-md text-on-surface focus:border-primary focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-full bg-deep-cocoa text-on-primary py-3 font-label text-label-lg hover:bg-primary transition-colors cursor-pointer"
              >
                Save Product
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
