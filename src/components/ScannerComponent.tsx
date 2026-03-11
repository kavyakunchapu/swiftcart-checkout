import { useState } from 'react';
import { Camera, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/store/cartStore';

const MOCK_PRODUCTS: Product[] = [
  { id: 'milk-001', name: 'Amul Toned Milk 500ml', price: 40 },
  { id: 'bread-001', name: 'Whole Wheat Bread', price: 30 },
  { id: 'choco-001', name: 'Dairy Milk Chocolate', price: 50 },
  { id: 'rice-001', name: 'Basmati Rice 1kg', price: 120 },
  { id: 'soap-001', name: 'Dove Soap Bar', price: 65 },
  { id: 'juice-001', name: 'Tropicana Orange Juice', price: 90 },
];

interface Props {
  onProductScanned: (product: Product) => void;
}

const ScannerComponent = ({ onProductScanned }: Props) => {
  const [scanning, setScanning] = useState(false);
  const [scannedProduct, setScannedProduct] = useState<Product | null>(null);

  const simulateScan = () => {
    setScanning(true);
    setScannedProduct(null);

    setTimeout(() => {
      const randomProduct =
        MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
      setScannedProduct(randomProduct);
      setScanning(false);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      {/* Scanner viewport */}
      <div className="relative bg-foreground/5 rounded-2xl aspect-[4/3] overflow-hidden border-2 border-dashed border-primary/30 flex items-center justify-center">
        {scanning ? (
          <>
            <div className="absolute inset-0 bg-foreground/10" />
            <div className="absolute left-4 right-4 h-0.5 bg-primary scanner-line" />
            <p className="text-muted-foreground text-sm font-medium animate-pulse">
              Scanning...
            </p>
          </>
        ) : (
          <div className="text-center space-y-3">
            <Camera className="h-12 w-12 mx-auto text-muted-foreground/50" />
            <p className="text-muted-foreground text-sm px-6">
              Point your camera at the product barcode to scan.
            </p>
          </div>
        )}
      </div>

      <Button onClick={simulateScan} disabled={scanning} className="w-full h-12 text-base font-semibold gap-2">
        <Zap className="h-5 w-5" />
        {scanning ? 'Scanning...' : 'Tap to Scan'}
      </Button>

      {/* Scanned product result */}
      {scannedProduct && (
        <div className="bg-card rounded-xl border p-4 space-y-3 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex items-center gap-3">
            <div className="h-14 w-14 rounded-lg bg-secondary flex items-center justify-center text-2xl">
              🏷️
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{scannedProduct.name}</h3>
              <p className="text-primary font-bold text-lg">₹{scannedProduct.price}</p>
            </div>
          </div>
          <Button
            onClick={() => {
              onProductScanned(scannedProduct);
              setScannedProduct(null);
            }}
            className="w-full"
          >
            Add to Cart
          </Button>
        </div>
      )}
    </div>
  );
};

export default ScannerComponent;
