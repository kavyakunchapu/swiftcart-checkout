import { useCartStore } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';

const SuccessPage = () => {
  const lastOrderId = useCartStore((s) => s.lastOrderId);

  return (
    <div className="max-w-sm mx-auto px-4 py-16 text-center space-y-6">
      <div className="flex justify-center">
        <div className="h-20 w-20 rounded-full bg-success/10 flex items-center justify-center">
          <CheckCircle2 className="h-12 w-12 text-success" />
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-extrabold text-foreground">Payment Successful!</h1>
        <p className="text-muted-foreground">Thank you for shopping with us.</p>
      </div>

      {lastOrderId && (
        <div className="bg-card rounded-xl border p-4 space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Order ID</p>
          <p className="font-mono font-bold text-foreground text-lg">{lastOrderId}</p>
        </div>
      )}

      <div className="bg-card rounded-xl border p-4 space-y-2">
        <p className="text-xs text-muted-foreground">Digital Receipt</p>
        <div className="mx-auto w-32 h-32 bg-secondary rounded-lg flex items-center justify-center">
          <span className="text-4xl">📱</span>
        </div>
        <p className="text-xs text-muted-foreground">Show this QR at the exit</p>
      </div>

      <Button asChild className="w-full h-12 text-base font-semibold rounded-xl">
        <Link to="/">Return to Home</Link>
      </Button>
    </div>
  );
};

export default SuccessPage;
