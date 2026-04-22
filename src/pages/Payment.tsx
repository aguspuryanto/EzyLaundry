import { useState, useEffect } from 'react';
import { CreditCard, CheckCircle2, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Payment() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [clientSecret, setClientSecret] = useState('');

  // This is a UI mockup for an external payment flow (Stripe/Midtrans concept)
  const amountToPay = 45000;
  
  useEffect(() => {
    // Attempt to create payment intent on load
    fetch('/api/create-payment-intent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: amountToPay, orderId: 'ORD-001' })
    })
    .then(res => res.json())
    .then(data => {
      setClientSecret(data.clientSecret);
    })
    .catch(console.error);
  }, []);

  const handlePay = () => {
    setLoading(true);
    // Simulate payment processing time
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6 bg-green-50 text-center">
        <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mb-6 shadow-xl shadow-green-500/20 animate-bounce">
          <CheckCircle2 size={48} />
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Pembayaran Berhasil!</h1>
        <p className="text-slate-500 mb-8">Terima kasih, pembayaran pesanan #ORD-001 telah kami terima.</p>
        <button 
          onClick={() => navigate('/orders')}
          className="py-4 px-8 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl shadow-sm"
        >
          Kembali ke Pesanan
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="p-6 bg-white shadow-sm flex items-center gap-4 border-b border-slate-100 z-10">
        <button onClick={() => navigate(-1)} className="p-2 border border-slate-200 rounded-xl">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-lg font-bold text-slate-900">Pembayaran Online</h1>
      </div>

      <div className="p-6 flex-1 overflow-y-auto">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 mb-6 flex flex-col items-center text-center">
          <p className="text-sm text-slate-500 uppercase tracking-wide font-medium mb-2">Total Tagihan</p>
          <h2 className="text-4xl font-bold text-slate-900 mb-1">Rp {amountToPay.toLocaleString('id-ID')}</h2>
          <p className="text-sm border bg-slate-50 border-slate-200 text-slate-600 px-3 py-1 rounded-full mt-4">Order #ORD-001 (Bapak Andi)</p>
        </div>

        <h3 className="text-sm font-semibold text-slate-900 mb-4 px-2">Pilih Metode Pembayaran</h3>
        
        <div className="flex flex-col gap-3 mb-8">
          {/* Card Mockup */}
          <div className="bg-white p-4 border-2 border-blue-600 rounded-2xl flex items-center justify-between cursor-pointer">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <CreditCard size={20} />
              </div>
              <p className="font-semibold text-slate-900 text-sm">Kartu Kredit / Debit</p>
            </div>
            <div className="w-5 h-5 rounded-full border-4 border-blue-600"></div>
          </div>

          <div className="bg-white p-4 border border-slate-200 rounded-2xl flex items-center justify-between cursor-pointer opacity-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 text-slate-500 rounded-xl flex items-center justify-center font-bold font-mono">
                VA
              </div>
              <p className="font-semibold text-slate-900 text-sm">Transfer Virtual Account</p>
            </div>
            <div className="w-5 h-5 rounded-full border border-slate-300"></div>
          </div>

          <div className="bg-white p-4 border border-slate-200 rounded-2xl flex items-center justify-between cursor-pointer opacity-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-slate-100 text-slate-500 rounded-xl flex items-center justify-center font-bold font-mono">
                QR
              </div>
              <p className="font-semibold text-slate-900 text-sm">QRIS / E-Wallet</p>
            </div>
            <div className="w-5 h-5 rounded-full border border-slate-300"></div>
          </div>
        </div>
      </div>

      <div className="p-6 bg-white border-t border-slate-100">
        <button 
          onClick={handlePay}
          disabled={loading || !clientSecret}
          className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl shadow-lg shadow-slate-900/20 active:scale-95 transition-all text-center"
        >
          {loading ? 'Memproses...' : `Bayar Rp ${amountToPay.toLocaleString('id-ID')}`}
        </button>
      </div>
    </div>
  );
}
