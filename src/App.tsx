import React, { useState } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import CategoryFilter from './components/CategoryFilter';
import CartSidebar from './components/CartSidebar';
import CheckoutModal from './components/CheckoutModal';
import LoginModal from './components/LoginModal';   
import { products } from './data/products';
import { Product } from './types/product';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  // Get unique categories
  const categories = Array.from(new Set(products.map(p => p.category)));

  // Filter products based on search and category
  const filteredProducts = products.filter((product: Product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handlePayment = () => {
    // In a real app, this would integrate with Stripe
    alert('Payment functionality would be implemented with Stripe API. Please set up your Stripe integration!');
    setIsCheckoutOpen(false);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header
          onCartOpen={() => setIsCartOpen(true)}
          onLoginOpen={() => setIsLoginOpen(true)} 
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-blue-900 mb-2">Shop Our Products</h1>
            <p className="text-black-600">Discover amazing products at great prices</p>
          </div>

          <CategoryFilter 
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />

          <ProductGrid products={filteredProducts} />
        </main>

        <CartSidebar 
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onCheckout={handleCheckout}
        />

        <CheckoutModal 
          isOpen={isCheckoutOpen}
          onClose={() => setIsCheckoutOpen(false)}
          onPayment={handlePayment}
        />

        <LoginModal 
          isOpen={isLoginOpen}
          onClose={() => setIsLoginOpen(false)} onRegisterOpen={function (): void {
            throw new Error('Function not implemented.');
          } }        />
      </div>
    </CartProvider>
  );
}

export default App;
