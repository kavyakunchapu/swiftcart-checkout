import { Product } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Check } from 'lucide-react';
import { useState } from 'react';

interface Props {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: Props) => {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-card rounded-xl border p-4 flex items-center gap-4 shadow-sm">
      <div className="h-16 w-16 rounded-lg bg-secondary flex items-center justify-center text-2xl shrink-0">
        🏷️
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground truncate">{product.name}</h3>
        <p className="text-primary font-bold text-lg">₹{product.price}</p>
      </div>
      <Button
        size="sm"
        onClick={handleAdd}
        className={added ? 'bg-success hover:bg-success' : ''}
      >
        {added ? <Check className="h-4 w-4" /> : <ShoppingCart className="h-4 w-4" />}
      </Button>
    </div>
  );
};

export default ProductCard;
