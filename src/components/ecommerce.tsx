import React, { useState, useEffect } from 'react';
import { ShoppingCart, Menu, X, Star, Plus, Minus, Search, User, Heart } from 'lucide-react';
import Hero from "../assets/hero.png";

const TraderKikiEcommerce = () => {
    
    interface CartItem {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
    rating: number;
    description: string;
    quantity: number;
  };

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const products = [
    {
      id: 1,
      name: "Neon Dreams Tee",
      price: 29.99,
      image: "https://via.placeholder.com/300x300/FF1493/00FFFF?text=NEON+TEE",
      category: "apparel",
      rating: 4.8,
      description: "Retro-futuristic t-shirt with holographic print"
    },
    {
      id: 2,
      name: "Synthwave Sunglasses",
      price: 45.99,
      image: "https://via.placeholder.com/300x300/00FFFF/FF1493?text=SYNTH+SHADES",
      category: "accessories",
      rating: 4.9,
      description: "Classic 80s style with modern UV protection"
    },
    {
      id: 3,
      name: "Vaporwave Vinyl",
      price: 24.99,
      image: "https://via.placeholder.com/300x300/FFFF00/8A2BE2?text=VAPOR+VINYL",
      category: "music",
      rating: 4.7,
      description: "Limited edition synthwave compilation"
    },
    {
      id: 4,
      name: "Cyber Jacket",
      price: 89.99,
      image: "https://via.placeholder.com/300x300/8A2BE2/00FFFF?text=CYBER+JACKET",
      category: "apparel",
      rating: 4.6,
      description: "Future-proof streetwear with LED accents"
    },
    {
      id: 5,
      name: "Retro Gaming Mouse",
      price: 39.99,
      image: "https://via.placeholder.com/300x300/FF1493/FFFF00?text=RETRO+MOUSE",
      category: "tech",
      rating: 4.5,
      description: "RGB gaming mouse with 80s vibes"
    },
    {
      id: 6,
      name: "Neon Backpack",
      price: 59.99,
      image: "https://via.placeholder.com/300x300/00FFFF/FF1493?text=NEON+BAG",
      category: "accessories",
      rating: 4.8,
      description: "Holographic material with LED strips"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'apparel', name: 'Apparel' },
    { id: 'accessories', name: 'Accessories' },
    { id: 'music', name: 'Music' },
    { id: 'tech', name: 'Tech' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Omit<CartItem, 'quantity'>) => {
    setCartItems((prev: CartItem[]) => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-turquoise-400 text-white" style={{ backgroundColor: '#40E0D0' }}>
      {/* Dotted Background */}
      <div className="fixed inset-0 opacity-50">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, black 2px, transparent 2px)',
          backgroundSize: '20px 20px'
        }} />
      </div>

      {/* Header */}
      <header className="relative z-50 bg-black border-2 border-t-white border-l-white border-r-black border-b-black">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-fuchsia-500 border-2 border-t-white border-l-white border-r-black border-b-black flex items-center justify-center font-bold text-white text-xl">
                TK
              </div>
              <div>
                <h1 className="text-2xl font-bold text-fuchsia-500">
                  TRADER KIKI
                </h1>
                <p className="text-xs text-fuchsia-500">Retro Future Store</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 border-2 font-bold transition-all ${
                    selectedCategory === category.id
                      ? 'bg-yellow-400 text-black border-t-black border-l-black border-r-white border-b-white'
                      : 'bg-turquoise-400 text-fuchsia-500 border-t-white border-l-white border-r-black border-b-black hover:bg-lime-400'
                  }`}
                  style={{ backgroundColor: selectedCategory === category.id ? '#FFFF00' : '#40E0D0' }}
                >
                  {category.name}
                </button>
              ))}
            </nav>

            {/* Right Side Icons */}
            <div className="flex items-center space-x-2">
              {/* Search */}
              <div className="relative hidden md:block">
                <div className="bg-white border-2 border-t-black border-l-black border-r-white border-b-white p-1">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-fuchsia-500" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 pr-4 py-1 bg-white border-0 text-fuchsia-500 placeholder-gray-600 focus:outline-none"
                  />
                </div>
              </div>

              <button className="p-2 bg-lime-400 border-2 border-t-white border-l-white border-r-black border-b-black hover:bg-yellow-400 transition-colors" style={{ backgroundColor: '#32CD32' }}>
                <User className="w-6 h-6 text-fuchsia-500" />
              </button>

              <button className="p-2 bg-fuchsia-500 border-2 border-t-white border-l-white border-r-black border-b-black hover:bg-yellow-400 transition-colors">
                <Heart className="w-6 h-6 text-white" />
              </button>

              {/* Cart */}
              <button className="relative p-2 bg-turquoise-400 border-2 border-t-white border-l-white border-r-black border-b-black hover:bg-yellow-400 transition-colors" style={{ backgroundColor: '#40E0D0' }}>
                <ShoppingCart className="w-6 h-6 text-fuchsia-500" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-yellow-400 text-fuchsia-500 text-xs border border-black w-6 h-6 flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 bg-lime-400 border-2 border-t-white border-l-white border-r-black border-b-black hover:bg-yellow-400 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                style={{ backgroundColor: '#32CD32' }}
              >
                {isMenuOpen ? <X className="w-6 h-6 text-fuchsia-500" /> : <Menu className="w-6 h-6 text-fuchsia-500" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black border-2 border-t-0 border-l-white border-r-black border-b-black">
            <div className="container mx-auto px-4 py-4 space-y-4">
              <div className="bg-white border-2 border-t-black border-l-black border-r-white border-b-white p-2">
                <Search className="absolute left-6 top-6 w-4 h-4 text-fuchsia-500" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-1 bg-white border-0 text-fuchsia-500 placeholder-gray-600 focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setIsMenuOpen(false);
                    }}
                    className={`px-4 py-2 border-2 font-bold transition-all ${
                      selectedCategory === category.id
                        ? 'bg-yellow-400 text-fuchsia-500 border-t-black border-l-black border-r-white border-b-white'
                        : 'bg-turquoise-400 text-fuchsia-500 border-t-white border-l-white border-r-black border-b-black hover:bg-lime-400'
                    }`}
                    style={{ backgroundColor: selectedCategory === category.id ? '#FFFF00' : '#40E0D0' }}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <img src={Hero} alt="Trader Kiki" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 relative">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent">
            {selectedCategory === 'all' ? 'ALL PRODUCTS' : categories.find(c => c.id === selectedCategory)?.name.toUpperCase()}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="group bg-turquoise-400 border-2 border-t-white border-l-white border-r-black border-b-black overflow-hidden transition-all transform hover:-translate-y-2"
                style={{ backgroundColor: '#40E0D0' }}
              >
                {/* Window Title Bar */}
                <div className="bg-black border-b-2 border-black px-2 py-1 flex items-center justify-between">
                  <span className="text-fuchsia-500 font-bold text-sm">{product.name}</span>
                  <div className="flex gap-1">
                    <div className="w-3 h-3 bg-yellow-400 border border-black"></div>
                    <div className="w-3 h-3 bg-fuchsia-500 border border-black"></div>
                    <div className="w-3 h-3 bg-red-500 border border-black"></div>
                  </div>
                </div>

                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover"
                  />
                  <button className="absolute top-2 right-2 p-1 bg-fuchsia-500 border-2 border-t-white border-l-white border-r-black border-b-black hover:bg-yellow-400 transition-colors">
                    <Heart className="w-4 h-4 text-white" />
                  </button>
                </div>
                
                <div className="p-4 bg-lime-400" style={{ backgroundColor: '#32CD32' }}>
                  <div className="flex items-center mb-2">
                    <div className="flex text-fuchsia-500 text-sm">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'fill-current' : 'fill-gray-400'}`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-fuchsia-500 font-bold">({product.rating})</span>
                  </div>
                  
                  <h4 className="text-lg font-bold text-fuchsia-500 mb-2">{product.name}</h4>
                  <p className="text-fuchsia-500 text-sm mb-4 font-semibold">{product.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="bg-yellow-400 px-2 py-1 border-2 border-t-white border-l-white border-r-black border-b-black">
                      <span className="text-xl font-bold text-fuchsia-500">
                        ${product.price}
                      </span>
                    </div>
                    <button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2 bg-fuchsia-500 text-white font-bold border-2 border-t-white border-l-white border-r-black border-b-black hover:bg-cyan-400 hover:text-fuchsia-500 transition-all flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      ADD
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-cyan-300 mb-2">No products found</h3>
              <p className="text-gray-300">Try adjusting your search or category filter</p>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-md border-t border-cyan-400/30 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-pink-500 bg-clip-text text-transparent mb-4">
                TRADER KIKI
              </h4>
              <p className="text-gray-300 text-sm">
                Your destination for retro-futuristic fashion and tech. Embrace the aesthetic of tomorrow's past.
              </p>
            </div>
            
            <div>
              <h5 className="text-lg font-semibold text-cyan-300 mb-4">Categories</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Apparel</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Accessories</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Music</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Tech</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-lg font-semibold text-cyan-300 mb-4">Support</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Returns</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Size Guide</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-lg font-semibold text-cyan-300 mb-4">Connect</h5>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-pink-400 transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">TikTok</a></li>
                <li><a href="#" className="hover:text-pink-400 transition-colors">Newsletter</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-cyan-400/30 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2025 Trader Kiki. All rights reserved. • Made with ❤️ in the cyberpunk future</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default TraderKikiEcommerce;