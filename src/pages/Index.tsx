import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ScanBarcode, ShoppingCart, Zap } from 'lucide-react';

const Index = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-3.5rem)] px-4 py-10">
      <div className="max-w-sm w-full space-y-8 text-center">
        <div className="space-y-2">
          <div className="text-5xl mb-4">🛒</div>
          <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
            Smart Queue-Free Shopping
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Scan products, view your bill, and pay instantly without waiting in line.
          </p>
        </div>

        <div className="space-y-3">
          <Button asChild className="w-full h-14 text-base font-semibold gap-3 rounded-xl shadow-md">
            <Link to="/scan">
              <Zap className="h-5 w-5" />
              Start Shopping
            </Link>
          </Button>

          <Button asChild variant="outline" className="w-full h-12 text-base font-medium gap-3 rounded-xl">
            <Link to="/scan">
              <ScanBarcode className="h-5 w-5" />
              Scan Product
            </Link>
          </Button>

          <Button asChild variant="secondary" className="w-full h-12 text-base font-medium gap-3 rounded-xl">
            <Link to="/cart">
              <ShoppingCart className="h-5 w-5" />
              View Cart
            </Link>
          </Button>
        </div>

        <p className="text-xs text-muted-foreground">
          No queues. No hassle. Just scan & go.
        </p>
      </div>
    </div>
  );
};

export default Index;
