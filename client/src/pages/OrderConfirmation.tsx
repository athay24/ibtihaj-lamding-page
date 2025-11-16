import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";
import { CheckCircle, Home, Printer } from "lucide-react";

export default function OrderConfirmation() {
  const [, navigate] = useLocation() as any;
  
  // Get order details from session storage or URL params
  const orderNumber = sessionStorage.getItem("lastOrderNumber") || "ORD-XXXX";
  const orderData = sessionStorage.getItem("lastOrderData");
  const parsedOrder = orderData ? JSON.parse(orderData) : null;

  const handlePrint = () => {
    window.print();
  };

  const handleContinueShopping = () => {
    sessionStorage.removeItem("lastOrderNumber");
    sessionStorage.removeItem("lastOrderData");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background text-foreground py-12">
      <div className="container max-w-3xl mx-auto px-4">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-green-100 rounded-full p-4">
              <CheckCircle className="w-16 h-16 text-green-600" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-primary mb-4">Order Confirmed!</h1>
          <p className="text-lg text-muted-foreground">
            Thank you for your order. We've received it and will process it shortly.
          </p>
        </div>

        {/* Order Number Card */}
        <Card className="p-8 mb-8 bg-white border-2 border-primary">
          <div className="text-center mb-6">
            <p className="text-muted-foreground text-sm mb-2">Order Number</p>
            <p className="text-3xl font-bold text-primary">{orderNumber}</p>
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Please save this order number for your records. You can use it to track your order.
          </p>
        </Card>

        {/* Order Details */}
        {parsedOrder && (
          <Card className="p-8 mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-6">Order Details</h2>
            
            {/* Shipping Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">Shipping Information</h3>
              <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                <p className="text-foreground"><span className="font-semibold">Name:</span> {parsedOrder.customerName}</p>
                <p className="text-foreground"><span className="font-semibold">Email:</span> {parsedOrder.customerEmail}</p>
                <p className="text-foreground"><span className="font-semibold">Phone:</span> {parsedOrder.customerPhone}</p>
                <p className="text-foreground"><span className="font-semibold">Address:</span> {parsedOrder.shippingAddress}</p>
                <p className="text-foreground"><span className="font-semibold">City:</span> {parsedOrder.city}</p>
                {parsedOrder.postalCode && (
                  <p className="text-foreground"><span className="font-semibold">Postal Code:</span> {parsedOrder.postalCode}</p>
                )}
              </div>
            </div>

            {/* Order Items */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">Items Ordered</h3>
              <div className="space-y-3">
                {parsedOrder.items && parsedOrder.items.map((item: any, index: number) => (
                  <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-semibold text-foreground">{item.productName}</p>
                      <p className="text-sm text-muted-foreground">{item.size} × {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-primary">{(item.totalPrice).toFixed(0)} BDT</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="border-t border-border pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-foreground">Subtotal:</span>
                <span className="font-semibold text-foreground">
                  {parsedOrder.items.reduce((sum: number, item: any) => sum + item.totalPrice, 0).toFixed(0)} BDT
                </span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-foreground">Shipping:</span>
                <span className="font-semibold text-foreground">Free</span>
              </div>
              <div className="flex justify-between items-center border-t border-border pt-4">
                <span className="text-lg font-bold text-foreground">Total:</span>
                <span className="text-2xl font-bold text-primary">
                  {parsedOrder.totalAmount.toFixed(0)} BDT
                </span>
              </div>
            </div>

            {/* Payment Method */}
            <div className="mt-8 p-4 bg-blue-50 rounded-lg">
              <p className="text-foreground"><span className="font-semibold">Payment Method:</span> Cash on Delivery (COD)</p>
              <p className="text-sm text-muted-foreground mt-2">
                You will pay the total amount when our delivery agent arrives at your location.
              </p>
            </div>

            {/* Delivery Information */}
            <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-semibold text-foreground mb-2">Estimated Delivery</h4>
              <p className="text-foreground">2-3 business days</p>
              <p className="text-sm text-muted-foreground mt-2">
                We will contact you via phone or email to confirm the delivery date and time.
              </p>
            </div>

            {/* Notes */}
            {parsedOrder.notes && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <p className="font-semibold text-foreground mb-2">Special Notes:</p>
                <p className="text-foreground">{parsedOrder.notes}</p>
              </div>
            )}
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button 
            onClick={handlePrint}
            variant="outline"
            className="flex items-center gap-2"
          >
            <Printer className="w-5 h-5" />
            Print Order
          </Button>
          <Button 
            onClick={handleContinueShopping}
            className="bg-primary hover:bg-red-700 text-white flex items-center gap-2"
          >
            <Home className="w-5 h-5" />
            Continue Shopping
          </Button>
        </div>

        {/* Contact Support */}
        <div className="mt-12 text-center">
          <h3 className="text-lg font-semibold text-foreground mb-4">Need Help?</h3>
          <p className="text-muted-foreground mb-4">
            If you have any questions about your order, please contact us:
          </p>
          <div className="space-y-2">
            <p className="text-foreground">
              <span className="font-semibold">Phone:</span> <a href="tel:01635545377" className="text-primary hover:text-red-700">01635545377</a>
            </p>
            <p className="text-foreground">
              <span className="font-semibold">Email:</span> <a href="mailto:support@ibtihaj.com" className="text-primary hover:text-red-700">support@ibtihaj.com</a>
            </p>
            <p className="text-foreground">
              <span className="font-semibold">WhatsApp:</span> <a href="https://wa.me/8801635545377" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-red-700">Chat with us</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
