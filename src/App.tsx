/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CartDrawer } from './components/CartDrawer';
import { CustomCakeModal } from './components/CustomCakeModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { Toast } from './components/Toast';
import { BakeryProvider, useBakery } from './context/BakeryContext';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { CakesPage } from './pages/CakesPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';

function BakeryRouter() {
  const { route } = useBakery();

  if (route === '/admin') {
    return (
      <>
        <AdminPage />
        <Toast />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      {route === '/' && <HomePage />}
      {route === '/menu' && <MenuPage />}
      {route === '/cakes' && <CakesPage />}
      {route === '/about' && <AboutPage />}
      {route === '/contact' && <ContactPage />}
      <Footer />
      <CartDrawer />
      <CustomCakeModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <BakeryProvider>
      <BakeryRouter />
    </BakeryProvider>
  );
}
