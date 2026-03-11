import { useCartStore, OrderRecord } from '@/store/cartStore';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { CheckCircle2, Download } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

const generateReceiptText = (order: OrderRecord): string => {
  const lines: string[] = [];
  lines.push('========================================');
  lines.push('         SMARTSHOP - RECEIPT');
  lines.push('========================================');
  lines.push('');
  lines.push(`Order ID: ${order.orderId}`);
  lines.push(`Date: ${order.date}`);
  lines.push('');
  lines.push('----------------------------------------');
  lines.push('Item                   Qty     Amount');
  lines.push('----------------------------------------');

  order.items.forEach((item) => {
    const name = item.name.length > 22 ? item.name.slice(0, 20) + '..' : item.name.padEnd(22);
    const qty = String(item.quantity).padStart(3);
    const amt = `Rs.${(item.price * item.quantity).toFixed(0)}`.padStart(10);
    lines.push(`${name} ${qty} ${amt}`);
  });

  lines.push('----------------------------------------');
  lines.push(`${'TOTAL'.padEnd(26)} Rs.${order.total.toFixed(0).padStart(8)}`);
  lines.push('========================================');
  lines.push('');
  lines.push('     Payment: Digital Wallet');
  lines.push('     Status: PAID');
  lines.push('');
  lines.push('   Thank you for shopping with us!');
  lines.push('     No queues. No hassle.');
  lines.push('========================================');

  return lines.join('\n');
};

const downloadReceipt = (order: OrderRecord) => {
  const text = generateReceiptText(order);
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `SmartShop_Receipt_${order.orderId}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

const SuccessPage = () => {
  const lastOrder = useCartStore((s) => s.lastOrder);

  return (
    <div className="max-w-sm mx-auto px-4 py-12 text-center space-y-6">
      {/* Success icon */}
      <div className="flex justify-center">
        <div className="h-24 w-24 rounded-full bg-success flex items-center justify-center animate-in zoom-in duration-500 shadow-lg">
          <CheckCircle2 className="h-14 w-14 text-success-foreground" />
        </div>
      </div>

      <div className="space-y-2 animate-in fade-in slide-in-from-bottom-3 duration-500">
        <h1 className="text-2xl font-extrabold text-foreground">Payment Successful!</h1>
        <p className="text-muted-foreground">Thank you for shopping with us.</p>
      </div>

      {lastOrder && (
        <>
          {/* Order ID + QR */}
          <div className="bg-card rounded-xl border p-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Order ID</p>
            <p className="font-mono font-bold text-foreground text-xl">{lastOrder.orderId}</p>

            <div className="flex justify-center">
              <div className="bg-secondary p-3 rounded-xl inline-block">
                <QRCodeSVG
                  value={`smartshop:order:${lastOrder.orderId}`}
                  size={120}
                  level="M"
                />
              </div>
            </div>
            <p className="text-xs text-muted-foreground">Show this QR code at the exit</p>
          </div>

          {/* Bill summary */}
          <div className="bg-card rounded-xl border p-4 space-y-3 text-left animate-in fade-in slide-in-from-bottom-5 duration-700">
            <h3 className="font-semibold text-foreground text-sm">Bill Summary</h3>
            <div className="space-y-2">
              {lastOrder.items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium text-foreground">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div className="border-t pt-2 flex justify-between font-bold text-foreground">
              <span>Total Paid</span>
              <span className="text-primary">₹{lastOrder.total}</span>
            </div>
            <p className="text-xs text-muted-foreground">{lastOrder.date}</p>
          </div>

          {/* Download receipt */}
          <Button
            onClick={() => downloadReceipt(lastOrder)}
            variant="outline"
            className="w-full h-12 text-base font-semibold rounded-xl gap-2"
          >
            <Download className="h-5 w-5" />
            Download Receipt
          </Button>
        </>
      )}

      <Button asChild className="w-full h-12 text-base font-semibold rounded-xl">
        <Link to="/">Return to Home</Link>
      </Button>
    </div>
  );
};

export default SuccessPage;
