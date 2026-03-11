import { CartItem } from '@/store/cartStore';

interface Props {
  items: CartItem[];
  total: number;
}

const PaymentSummary = ({ items, total }: Props) => {
  return (
    <div className="bg-card rounded-xl border p-4 space-y-3">
      <h3 className="font-semibold text-foreground">Order Summary</h3>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between text-sm">
            <span className="text-muted-foreground">
              {item.name} × {item.quantity}
            </span>
            <span className="font-medium text-foreground">₹{item.price * item.quantity}</span>
          </div>
        ))}
      </div>
      <div className="border-t pt-3 flex justify-between font-bold text-foreground">
        <span>Total</span>
        <span className="text-primary">₹{total}</span>
      </div>
    </div>
  );
};

export default PaymentSummary;
