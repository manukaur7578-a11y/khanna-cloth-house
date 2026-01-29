
import React, { useState, useMemo } from 'react';
import { Product, View, CartItem } from './types';
import { PRODUCTS, SHOPS } from './data';
import Header from './components/Header';
import AIConcierge from './components/AIConcierge';
import SellerPortal from './components/SellerPortal';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('customer');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.shopName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const renderContent = () => {
    if (currentView === 'seller') {
      return <SellerPortal />;
    }

    if (currentView === 'checkout') {
      return (
        <div className="max-w-7xl mx-auto px-4 py-10">
          <h1 className="text-3xl font-bold mb-8">Your Shopping Bag</h1>
          {cart.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl shadow-sm">
              <p className="text-gray-500 mb-4 text-lg">Your bag is empty. Start shopping local!</p>
              <button 
                onClick={() => setCurrentView('customer')}
                className="bg-orange-600 text-white px-8 py-3 rounded-full font-bold shadow-lg"
              >
                Explore Khanna Shops
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2 space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center">
                    <img src={item.image} className="h-24 w-24 object-cover rounded-xl" />
                    <div className="ml-6 flex-1">
                      <h3 className="font-bold text-lg">{item.name}</h3>
                      <p className="text-gray-500 text-sm">{item.shopName}</p>
                      <div className="mt-2 flex items-center">
                        <button className="text-xs bg-gray-100 px-2 py-1 rounded">-</button>
                        <span className="mx-3 font-medium">{item.quantity}</span>
                        <button className="text-xs bg-gray-100 px-2 py-1 rounded">+</button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-lg">₹{(item.price * item.quantity).toLocaleString()}</p>
                      <button onClick={() => removeFromCart(item.id)} className="text-red-500 text-sm mt-2">Remove</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-lg h-fit border border-gray-100">
                <h3 className="text-xl font-bold mb-6">Order Summary</h3>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Local Delivery (Khanna)</span>
                    <span className="text-green-600">FREE</span>
                  </div>
                  <div className="border-t pt-4 flex justify-between font-bold text-xl">
                    <span>Total</span>
                    <span>₹{cartTotal.toLocaleString()}</span>
                  </div>
                </div>
                <button className="w-full bg-orange-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-orange-700 transition-transform active:scale-95">
                  Confirm Local Order
                </button>
                <p className="text-xs text-center text-gray-400 mt-4">Cash on Delivery available for all Khanna residents</p>
              </div>
            </div>
          )}
        </div>
      );
    }

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="mb-12 rounded-3xl overflow-hidden relative bg-gray-900 text-white py-24 px-10">
          <img src="https://picsum.photos/seed/punjab-textile/1200/400" className="absolute inset-0 w-full h-full object-cover opacity-40" />
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-5xl font-black mb-6 leading-tight">Authentic Fashion From The Heart Of Khanna</h1>
            <p className="text-xl mb-8 opacity-90">Discover the finest Phulkari, Juttis, and Handloom collections from local shops you know and trust.</p>
            <div className="flex space-x-4">
              <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full font-bold shadow-xl transition-all">
                Shop Collection
              </button>
              <button className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 px-8 py-4 rounded-full font-bold transition-all">
                Our Shops
              </button>
            </div>
          </div>
        </section>

        {/* Filters */}
        <div className="mb-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat ? 'bg-orange-600 text-white shadow-md' : 'bg-white border border-gray-200 text-gray-600 hover:border-orange-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-96">
            <input 
              type="text"
              placeholder="Search local styles or shops..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map(product => (
            <div key={product.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                   <button 
                    onClick={() => addToCart(product)}
                    className="bg-white text-gray-900 p-3 rounded-full hover:bg-orange-600 hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="bg-white/90 backdrop-blur-sm text-xs font-bold px-3 py-1 rounded-full text-orange-700 shadow-sm uppercase tracking-wider">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors leading-tight line-clamp-2">
                    {product.name}
                  </h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">{product.shopName}</p>
                <div className="mt-auto flex justify-between items-center">
                  <span className="text-xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                  <button 
                    onClick={() => addToCart(product)}
                    className="text-orange-600 hover:text-orange-700 font-bold text-sm flex items-center"
                  >
                    Add to Bag
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24">
            <div className="bg-orange-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 9.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No matching outfits found</h3>
            <p className="text-gray-500">Try searching for Phulkari, Suits or different shop names.</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        currentView={currentView} 
        onNavigate={setCurrentView} 
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)} 
      />
      
      <main className="flex-grow">
        {renderContent()}
      </main>

      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-bold mb-6 text-orange-500">KHANNA CLOTH HUB</h2>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Empowering local shops of Khanna, Punjab to reach customers everywhere. 
              Built for the community, by the community.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Facebook</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">Local Directory</a>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-6">Marketplace</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Phulkari Suits</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Punjabi Juttis</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Wedding Wear</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Summer Handlooms</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-6">Partners</h3>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li><a href="#" className="hover:text-white transition-colors" onClick={() => setCurrentView('seller')}>Become a Seller</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shop Onboarding</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Seller Policies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Delivery Partners</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
          <p>© 2024 Khanna Cloth Hub. Serving the community since the era of the Grain Market.</p>
        </div>
      </footer>

      <AIConcierge />
    </div>
  );
};

export default App;
