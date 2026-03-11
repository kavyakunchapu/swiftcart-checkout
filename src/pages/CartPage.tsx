import { useCartStore } from '@/store/cartStore';
import CartItemRow from '@/components/CartItemRow';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';

const CartPage = () => {
  const { items, updateQuantity, removeItem, getTotal } = useCartStore();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="max-w-sm mx-auto px-4 py-16 text-center space-y-4">
        <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground/40" />
        <h2 className="text-lg font-semibold text-foreground">Your cart is empty</h2>
        <p className="text-muted-foreground text-sm">Scan some products to get started</p>
        <Button asChild>
          <Link to="/scan">Start Scanning</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-6 space-y-4">
      <h1 className="text-xl font-bold text-foreground">Shopping Cart</h1>
      <div className="space-y-3">
        {items.map((item) => (
          <CartItemRow
            key={item.id}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeItem}
          />
        ))}
      </div>

      <div className="bg-card rounded-xl border p-4 flex justify-between items-center font-bold text-foreground">
        <span>Total</span>
        <span className="text-primary text-xl">₹{total}</span>
      </div>

      <Button asChild className="w-full h-12 text-base font-semibold rounded-xl">
        <Link to="/payment">Proceed to Payment</Link>
      </Button>
    </div>
  );
};

export default CartPage;
