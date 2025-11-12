import { useState, useEffect } from 'react';
import { Tv, Gamepad2, ShoppingCart, Smartphone } from 'lucide-react';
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

const categoryIcons: Record<string, any> = {
  streaming: Tv,
  gaming: Gamepad2,
  ecommerce: ShoppingCart,
  telecom: Smartphone,
};

export default function DigitalShop() {
  const { t, language } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_active', true)
        .eq('type', 'digital')
        .limit(8);

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', 'streaming', 'gaming', 'telecom', 'ecommerce'];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <section id="shop" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t('shop.title')}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            {t('shop.subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((cat) => {
            const Icon = cat !== 'all' ? categoryIcons[cat] : null;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-slate-900 text-white shadow-lg'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                {Icon && <Icon className="w-5 h-5" />}
                {cat === 'all' ? t('shop.all') : t(`shop.${cat}`)}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-slate-900 border-t-transparent"></div>
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => {
              const Icon = categoryIcons[product.category];
              return (
                <div
                  key={product.id}
                  className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                >
                  <div className="relative h-48 bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                    {Icon && (
                      <Icon className="w-16 h-16 text-slate-400 group-hover:text-slate-600 transition-colors" />
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                      {language === 'fr' ? product.name : product.name_en}
                    </h3>
                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">
                      {language === 'fr' ? product.description : product.description_en}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-slate-900">
                        {product.price}€
                      </span>
                      <button className="bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition">
                        {t('shop.buy')}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-600 text-lg">
              {t('shop.no_products')}
            </p>
          </div>
        )}

        <div className="text-center mt-12">
          <a
            href="#all-products"
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-slate-800 transition-all shadow-lg"
          >
            {t('shop.view_all')}
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
