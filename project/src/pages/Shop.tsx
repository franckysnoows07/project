import { useState, useEffect } from 'react';
import { Tv, Gamepad2, ShoppingCart, Smartphone, Plus, Minus, X, Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';

interface Product {
  id: string;
  name: string;
  name_en: string;
  description: string;
  description_en: string;
  category: string;
  price: number;
  currency: string;
  image_url: string;
}

interface CartItem extends Product {
  quantity: number;
}

const categoryIcons: Record<string, any> = {
  streaming: Tv,
  gaming: Gamepad2,
  ecommerce: ShoppingCart,
  telecom: Smartphone,
};

export default function Shop() {
  const { t, language } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
    loadCartFromStorage();

    const hash = window.location.hash;
    const urlParams = new URLSearchParams(hash.split('?')[1] || '');
    const category = urlParams.get('cat');
    if (category) {
      setSelectedCategory(category);
    }
  }, []);

  useEffect(() => {
    saveCartToStorage();
  }, [cart]);

  const loadProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .eq('type', 'digital');

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
      setProducts(getMockProducts());
    } finally {
      setLoading(false);
    }
  };

  const getMockProducts = (): Product[] => [
    {
      id: '1',
      name: 'Netflix Premium 1 Mois',
      name_en: 'Netflix Premium 1 Month',
      description: 'Accès complet 4K, 4 écrans',
      description_en: 'Full 4K access, 4 screens',
      category: 'streaming',
      price: 12.99,
      currency: 'EUR',
      image_url: '',
    },
    {
      id: '2',
      name: 'Disney+ Premium 1 Mois',
      name_en: 'Disney+ Premium 1 Month',
      description: 'Tous les contenus Disney, Marvel, Star Wars',
      description_en: 'All Disney, Marvel, Star Wars content',
      category: 'streaming',
      price: 8.99,
      currency: 'EUR',
      image_url: '',
    },
    {
      id: '3',
      name: 'Spotify Premium 3 Mois',
      name_en: 'Spotify Premium 3 Months',
      description: 'Musique illimitée sans publicité',
      description_en: 'Unlimited music without ads',
      category: 'streaming',
      price: 24.99,
      currency: 'EUR',
      image_url: '',
    },
    {
      id: '4',
      name: 'PlayStation Plus 12 Mois',
      name_en: 'PlayStation Plus 12 Months',
      description: 'Jeux gratuits et multijoueur en ligne',
      description_en: 'Free games and online multiplayer',
      category: 'gaming',
      price: 59.99,
      currency: 'EUR',
      image_url: '',
    },
    {
      id: '5',
      name: 'Xbox Game Pass Ultimate 3 Mois',
      name_en: 'Xbox Game Pass Ultimate 3 Months',
      description: 'Plus de 100 jeux inclus',
      description_en: 'Over 100 games included',
      category: 'gaming',
      price: 39.99,
      currency: 'EUR',
      image_url: '',
    },
    {
      id: '6',
      name: 'Amazon Prime 12 Mois',
      name_en: 'Amazon Prime 12 Months',
      description: 'Livraison gratuite et Prime Video',
      description_en: 'Free shipping and Prime Video',
      category: 'ecommerce',
      price: 69.99,
      currency: 'EUR',
      image_url: '',
    },
    {
      id: '7',
      name: 'Recharge Mobile 20€',
      name_en: 'Mobile Top-up 20€',
      description: 'Tous opérateurs internationaux',
      description_en: 'All international carriers',
      category: 'telecom',
      price: 20.00,
      currency: 'EUR',
      image_url: '',
    },
    {
      id: '8',
      name: 'Steam Wallet 50€',
      name_en: 'Steam Wallet 50€',
      description: 'Crédit pour jeux PC',
      description_en: 'Credit for PC games',
      category: 'gaming',
      price: 50.00,
      currency: 'EUR',
      image_url: '',
    },
  ];

  const loadCartFromStorage = () => {
    const stored = localStorage.getItem('luxiway_cart');
    if (stored) {
      setCart(JSON.parse(stored));
    }
  };

  const saveCartToStorage = () => {
    localStorage.setItem('luxiway_cart', JSON.stringify(cart));
  };

  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(cart.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(cart.map((item) => {
      if (item.id === productId) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter((item) => item.quantity > 0));
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const getCartTotal = () => {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  };

  const categories = ['all', 'streaming', 'gaming', 'telecom', 'ecommerce'];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {language === 'fr' ? 'Boutique Digitale' : 'Digital Shop'}
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-amber-400 to-amber-600 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            {language === 'fr'
              ? 'Abonnements premium, crédits gaming et recharges mobiles'
              : 'Premium subscriptions, gaming credits and mobile top-ups'}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="flex flex-wrap gap-3 mb-8">
              {categories.map((cat) => {
                const Icon = cat !== 'all' ? categoryIcons[cat] : null;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all ${
                      selectedCategory === cat
                        ? 'bg-slate-900 text-white shadow-lg'
                        : 'bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {cat === 'all' ? t('shop.all') : t(`shop.${cat}`)}
                  </button>
                );
              })}
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-900 border-t-transparent"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => {
                  const Icon = categoryIcons[product.category];
                  return (
                    <div
                      key={product.id}
                      className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
                    >
                      <div className="relative h-40 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                        {Icon && <Icon className="w-12 h-12 text-slate-400" />}
                      </div>
                      <div className="p-5">
                        <h3 className="text-lg font-bold text-slate-900 mb-2">
                          {language === 'fr' ? product.name : product.name_en}
                        </h3>
                        <p className="text-slate-600 text-sm mb-4">
                          {language === 'fr' ? product.description : product.description_en}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-2xl font-bold text-slate-900">
                            {product.price.toFixed(2)}€
                          </span>
                          <button
                            onClick={() => addToCart(product)}
                            className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition flex items-center gap-2"
                          >
                            <ShoppingCart className="w-4 h-4" />
                            {t('shop.buy')}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="lg:w-96">
            <div className="sticky top-24">
              <div className="bg-white rounded-xl shadow-xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-slate-900">
                    {language === 'fr' ? 'Panier' : 'Cart'}
                  </h2>
                  <span className="bg-amber-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    {getCartCount()}
                  </span>
                </div>

                {cart.length === 0 ? (
                  <div className="text-center py-12">
                    <ShoppingCart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                    <p className="text-slate-500">
                      {language === 'fr' ? 'Votre panier est vide' : 'Your cart is empty'}
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                        >
                          <div className="flex-1">
                            <h4 className="font-semibold text-slate-900 text-sm">
                              {language === 'fr' ? item.name : item.name_en}
                            </h4>
                            <p className="text-amber-600 font-bold">
                              {item.price.toFixed(2)}€
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="w-8 h-8 bg-slate-200 hover:bg-slate-300 rounded flex items-center justify-center transition"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="w-8 text-center font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="w-8 h-8 bg-slate-200 hover:bg-slate-300 rounded flex items-center justify-center transition"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => removeFromCart(item.id)}
                              className="w-8 h-8 bg-red-100 hover:bg-red-200 text-red-600 rounded flex items-center justify-center transition ml-2"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-slate-200 pt-4 mb-6">
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span className="text-slate-900">Total</span>
                        <span className="text-amber-600">{getCartTotal().toFixed(2)}€</span>
                      </div>
                    </div>

                    <a
                      href="#checkout"
                      className="block w-full bg-gradient-to-r from-amber-500 to-amber-600 text-white py-4 rounded-lg font-semibold text-center hover:from-amber-400 hover:to-amber-500 transition-all shadow-lg hover:shadow-xl"
                    >
                      <div className="flex items-center justify-center gap-2">
                        <Check className="w-5 h-5" />
                        {language === 'fr' ? 'Commander' : 'Checkout'}
                      </div>
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
