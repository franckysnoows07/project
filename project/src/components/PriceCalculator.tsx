import { useState } from 'react';
import { Plus, Trash2, Download, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface CalculatorItem {
  id: string;
  service: string;
  description: string;
  quantity: number;
  unitPrice: number;
}

export default function PriceCalculator() {
  const { t } = useLanguage();
  const [items, setItems] = useState<CalculatorItem[]>([]);
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
  });

  const serviceOptions = [
    { value: 'personal_shopping', label: 'Personal Shopping', basePrice: 150 },
    { value: 'logistics', label: 'Logistique', basePrice: 200 },
    { value: 'gastronomy', label: 'Gastronomie', basePrice: 300 },
    { value: 'lifestyle', label: 'Lifestyle VIP', basePrice: 500 },
    { value: 'airport_transfer', label: 'Transfert Aéroport', basePrice: 80 },
    { value: 'event_booking', label: 'Réservation Événement', basePrice: 250 },
  ];

  const addItem = () => {
    const newItem: CalculatorItem = {
      id: Date.now().toString(),
      service: serviceOptions[0].value,
      description: '',
      quantity: 1,
      unitPrice: serviceOptions[0].basePrice,
    };
    setItems([...items, newItem]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const updateItem = (id: string, field: keyof CalculatorItem, value: any) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          if (field === 'service') {
            const selectedService = serviceOptions.find((s) => s.value === value);
            return {
              ...item,
              service: value,
              unitPrice: selectedService?.basePrice || 0,
            };
          }
          return { ...item, [field]: value };
        }
        return item;
      })
    );
  };

  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
  const tax = subtotal * 0.2;
  const total = subtotal + tax;

  const generatePDF = () => {
    alert('Génération du PDF en cours... (à implémenter avec jsPDF)');
  };

  const sendToWhatsApp = () => {
    const message = `Bonjour LUXIWAY,\n\nJe souhaite obtenir un devis pour:\n\n${items
      .map(
        (item, i) =>
          `${i + 1}. ${item.service} x${item.quantity} - ${item.quantity * item.unitPrice}€`
      )
      .join('\n')}\n\nTotal: ${total.toFixed(2)}€\n\nNom: ${customerInfo.name}\nEmail: ${
      customerInfo.email
    }\nTéléphone: ${customerInfo.phone}`;

    const whatsappUrl = `https://wa.me/33123456789?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="calculator" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            {t('calculator.title')}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto mb-8"></div>
          <p className="text-xl text-slate-600">{t('calculator.subtitle')}</p>
        </div>

        <div className="bg-slate-50 rounded-2xl p-8 shadow-lg">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-6">{t('calculator.customer_info')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input
                type="text"
                placeholder={t('calculator.full_name')}
                value={customerInfo.name}
                onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                className="px-4 py-3 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 outline-none transition"
              />
              <input
                type="email"
                placeholder={t('calculator.email')}
                value={customerInfo.email}
                onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                className="px-4 py-3 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 outline-none transition"
              />
              <input
                type="tel"
                placeholder={t('calculator.phone')}
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                className="px-4 py-3 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 outline-none transition"
              />
            </div>
          </div>

          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">{t('calculator.services')}</h3>
              <button
                onClick={addItem}
                className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition"
              >
                <Plus className="w-4 h-4" />
                {t('calculator.add_item')}
              </button>
            </div>

            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="bg-white rounded-lg p-4 shadow">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    <select
                      value={item.service}
                      onChange={(e) => updateItem(item.id, 'service', e.target.value)}
                      className="md:col-span-4 px-4 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 outline-none transition"
                    >
                      {serviceOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      placeholder={t('calculator.description')}
                      value={item.description}
                      onChange={(e) => updateItem(item.id, 'description', e.target.value)}
                      className="md:col-span-3 px-4 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 outline-none transition"
                    />

                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)
                      }
                      className="md:col-span-2 px-4 py-2 rounded-lg border border-slate-300 focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 outline-none transition"
                    />

                    <div className="md:col-span-2 flex items-center justify-end">
                      <span className="text-lg font-semibold text-slate-900">
                        {(item.quantity * item.unitPrice).toFixed(2)}€
                      </span>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="md:col-span-1 text-red-500 hover:text-red-700 transition"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}

              {items.length === 0 && (
                <div className="text-center py-12 text-slate-500">
                  {t('calculator.empty')}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow mb-8">
            <div className="space-y-2">
              <div className="flex justify-between text-slate-700">
                <span>{t('calculator.subtotal')}</span>
                <span className="font-semibold">{subtotal.toFixed(2)}€</span>
              </div>
              <div className="flex justify-between text-slate-700">
                <span>{t('calculator.tax')}</span>
                <span className="font-semibold">{tax.toFixed(2)}€</span>
              </div>
              <div className="border-t border-slate-200 pt-2 flex justify-between text-xl font-bold text-slate-900">
                <span>{t('calculator.total')}</span>
                <span>{total.toFixed(2)}€</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={generatePDF}
              disabled={items.length === 0}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-slate-900 text-white px-6 py-4 rounded-lg font-semibold hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download className="w-5 h-5" />
              {t('calculator.download_pdf')}
            </button>
            <button
              onClick={sendToWhatsApp}
              disabled={items.length === 0 || !customerInfo.name || !customerInfo.phone}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-4 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <MessageCircle className="w-5 h-5" />
              {t('calculator.send_whatsapp')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
