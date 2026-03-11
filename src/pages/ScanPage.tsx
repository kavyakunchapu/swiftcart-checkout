import ScannerComponent from '@/components/ScannerComponent';
import { useCartStore } from '@/store/cartStore';
import { Product } from '@/store/cartStore';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingCart } from 'lucide-react';

const ScanPage = () => {
  const addItem = useCartStore((s) => s.addItem);
  const itemCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const total = useCartStore((s) => s.getTotal());

  const handleProductScanned = (product: Product) => {
    addItem(product);
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-6 space-y-4">
      <div className="text-center space-y-1">
        <h1 className="text-xl font-bold text-foreground">Scan Product</h1>
        <p className="text-muted-foreground text-sm">
          Keep scanning to add multiple items
        </p>
      </div>

      <ScannerComponent onProductScanned={handleProductScanned} />

      {itemCount > 0 && (
        <div className="bg-card rounded-xl border p-4 flex items-center justify-between shadow-sm animate-in fade-in">
          <div>
            <p className="text-sm text-muted-foreground">{itemCount} items in cart</p>
            <p className="font-bold text-primary text-lg">₹{total}</p>
          </div>
          <Button asChild className="gap-2">
            <Link to="/cart">
              <ShoppingCart className="h-4 w-4" />
              View Cart
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
};

export default ScanPage;
