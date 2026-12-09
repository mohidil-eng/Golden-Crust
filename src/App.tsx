/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { StoreProvider } from './context/StoreContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { CraftSection } from './components/CraftSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrdersModal } from './components/OrdersModal';

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1915]">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <CatalogSection />
          <CraftSection />
        </main>
        <Footer />

        <ProductModal />
        <CartDrawer />
        <CheckoutModal />
        <OrdersModal />
      </div>
    </StoreProvider>
  );
}
