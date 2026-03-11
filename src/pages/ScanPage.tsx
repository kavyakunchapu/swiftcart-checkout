import ScannerComponent from '@/components/ScannerComponent';
import { useCartStore } from '@/store/cartStore';
import { Product } from '@/store/cartStore';
import { toast } from 'sonner';

const ScanPage = () => {
  const addItem = useCartStore((s) => s.addItem);

  const handleProductScanned = (product: Product) => {
    addItem(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="max-w-sm mx-auto px-4 py-6 space-y-4">
      <div className="text-center space-y-1">
        <h1 className="text-xl font-bold text-foreground">Scan Product</h1>
        <p className="text-muted-foreground text-sm">
          Scan barcodes to add items to your cart
        </p>
      </div>
      <ScannerComponent onProductScanned={handleProductScanned} />
    </div>
  );
};

export default ScanPage;
