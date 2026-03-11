import { useCartStore } from '@/store/cartStore';
import PaymentSummary from '@/components/PaymentSummary';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { CreditCard } from 'lucide-react';
import { useState } from 'react';

const PaymentPage = () => {
  const { items, getTotal, completeOrder } = useCartStore();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const total = getTotal();

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      completeOrder();
      navigate('/success');
    }, 2000);
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-6 space-y-6">
      <h1 className="text-xl font-bold text-foreground">Payment</h1>
      <PaymentSummary items={items} total={total} />

      <div className="bg-card rounded-xl border p-4 space-y-3">
        <h3 className="font-semibold text-foreground text-sm">Payment Method</h3>
        <div className="flex items-center gap-3 p-3 rounded-lg bg-secondary">
          <CreditCard className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-foreground">Digital Wallet</span>
        </div>
      </div>

      <Button
        onClick={handlePay}
        disabled={processing}
        className="w-full h-12 text-base font-semibold rounded-xl gap-2"
      >
        {processing ? (
          <span className="animate-pulse">Processing...</span>
        ) : (
          <>Pay ₹{total}</>
        )}
      </Button>
    </div>
  );
};

export default PaymentPage;
