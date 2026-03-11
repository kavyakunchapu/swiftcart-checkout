import { useState } from 'react';
import { Camera, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/store/cartStore';
import { toast } from 'sonner';

const MOCK_PRODUCTS: Product[] = [
  { id: 'milk-001', name: 'Amul Toned Milk 500ml', price: 40 },
  { id: 'bread-001', name: 'Whole Wheat Bread', price: 30 },
  { id: 'choco-001', name: 'Dairy Milk Chocolate', price: 50 },
  { id: 'rice-001', name: 'Basmati Rice 1kg', price: 120 },
  { id: 'soap-001', name: 'Dove Soap Bar', price: 65 },
  { id: 'juice-001', name: 'Tropicana Orange Juice', price: 90 },
  { id: 'biscuit-001', name: 'Parle-G Biscuits', price: 20 },
  { id: 'chips-001', name: 'Lays Classic Chips', price: 30 },
  { id: 'water-001', name: 'Bisleri Water 1L', price: 20 },
  { id: 'tea-001', name: 'Tata Tea Gold 250g', price: 110 },
];

interface ScannedEntry {
  product: Product;
  addedAt: number;
}

interface Props {
  onProductScanned: (product: Product) => void;
}

const ScannerComponent = ({ onProductScanned }: Props) => {
  const [scanning, setScanning] = useState(false);
  const [scannedHistory, setScannedHistory] = useState<ScannedEntry[]>([]);

  const simulateScan = () => {
    setScanning(true);

    setTimeout(() => {
      const randomProduct =
        MOCK_PRODUCTS[Math.floor(Math.random() * MOCK_PRODUCTS.length)];
      onProductScanned(randomProduct);
      setScannedHistory((prev) => [
        { product: randomProduct, addedAt: Date.now() },
        ...prev,
      ]);
      toast.success(`${randomProduct.name} added to cart!`);
      setScanning(false);
    }, 1200);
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

      {/* Scan history */}
      {scannedHistory.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground">
            Scanned Items ({scannedHistory.length})
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {scannedHistory.map((entry, i) => (
              <div
                key={`${entry.product.id}-${entry.addedAt}`}
                className={`flex items-center justify-between bg-card rounded-lg border p-3 text-sm ${
                  i === 0 ? 'ring-2 ring-primary/20 animate-in fade-in slide-in-from-bottom-2' : ''
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className="text-lg">🏷️</span>
                  <span className="font-medium text-foreground">{entry.product.name}</span>
                </div>
                <span className="font-bold text-primary">₹{entry.product.price}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ScannerComponent;
