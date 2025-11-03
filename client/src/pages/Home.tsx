import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRef } from "react";
import { 
  Truck, 
  Leaf, 
  Shield, 
  RotateCcw,
  MessageCircle,
  Phone,
  Star
} from "lucide-react";

export default function Home() {
  const productSectionRef = useRef<HTMLDivElement>(null);

  const scrollToProducts = () => {
    productSectionRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="container flex items-center justify-between py-3">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center hover:opacity-90 transition-opacity">
            <img src="/ibtihaj-logo.png" alt="Ibtihaj Logo" className="h-12 md:h-14 w-auto" />
          </a>
        </div>
      </nav>

      {/* Section 1: Hero Section */}
      <section className="bg-gradient-to-b from-amber-50 to-background py-20 md:py-32">
        <div className="container max-w-4xl mx-auto text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 leading-tight">
            The Tea that Tells the Tale of Bangladesh.
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed max-w-2xl mx-auto">
            Handpicked from the earliest harvest to bring out the purest flavor and aroma. Every sip tells a story of our soil, our people, and our heritage.
          </p>
          <Button 
            onClick={scrollToProducts}
            className="bg-accent hover:bg-yellow-600 text-accent-foreground px-8 py-6 text-lg font-semibold rounded-lg shadow-lg transition-all"
          >
            Shop Our Signature Tea
          </Button>
        </div>
      </section>

      {/* Section 2: Trust Badges */}
      <section className="bg-white py-12 md:py-16 border-b border-border">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Badge 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent bg-opacity-10 p-4 rounded-full mb-4">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Cash on Delivery</h3>
              <p className="text-sm text-muted-foreground mt-2">Pay when you receive</p>
            </div>

            {/* Badge 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent bg-opacity-10 p-4 rounded-full mb-4">
                <Leaf className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Home Delivery Across Bangladesh</h3>
              <p className="text-sm text-muted-foreground mt-2">Fast & reliable shipping</p>
            </div>

            {/* Badge 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent bg-opacity-10 p-4 rounded-full mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">100% Authentic Tea</h3>
              <p className="text-sm text-muted-foreground mt-2">Certified premium quality</p>
            </div>

            {/* Badge 4 */}
            <div className="flex flex-col items-center text-center">
              <div className="bg-accent bg-opacity-10 p-4 rounded-full mb-4">
                <RotateCcw className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Money Back Guarantee</h3>
              <p className="text-sm text-muted-foreground mt-2">100% satisfaction guaranteed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Product & Offer */}
      <section ref={productSectionRef} className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Product Images */}
            <div className="flex flex-col gap-6">
              <div className="bg-white rounded-lg p-8 shadow-md border border-border">
                <div className="bg-gradient-to-br from-red-100 to-amber-50 rounded-lg p-12 flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-primary mb-2">200g</div>
                    <p className="text-gray-600">Sample Pack</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-8 shadow-md border border-border">
                <div className="bg-gradient-to-br from-red-100 to-amber-50 rounded-lg p-12 flex items-center justify-center h-64">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-primary mb-2">500g</div>
                    <p className="text-gray-600">Family Pack</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="space-y-6">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
                  Ibtihaj Signature Flush Tea
                </h2>
                <p className="text-gray-600 text-lg mb-6">
                  Experience the finest premium black tea from Bangladesh's most prestigious gardens.
                </p>
              </div>

              {/* Pricing */}
              <div className="bg-white rounded-lg p-6 border border-border space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Available Sizes & Pricing</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-lg font-medium">200g (Sample Pack)</span>
                    <span className="text-2xl font-bold text-primary">250 BDT</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">500g (Family Pack)</span>
                    <span className="text-2xl font-bold text-primary">450 BDT</span>
                  </div>
                </div>
              </div>

              {/* Key Features */}
              <div className="bg-white rounded-lg p-6 border border-border space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Key Features</h3>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-xl">✓</span>
                    <span className="text-gray-700">Finest Signature Flush</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-xl">✓</span>
                    <span className="text-gray-700">Single Blend (No mixing, pure taste)</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-xl">✓</span>
                    <span className="text-gray-700">Rich Aromatic Flavor</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-accent text-xl">✓</span>
                    <span className="text-gray-700">Requires less tea per cup</span>
                  </li>
                </ul>
              </div>

              {/* Order Buttons */}
              <div className="space-y-3 pt-4">
                <a 
                  href="https://m.me/ibtihaj" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full bg-primary hover:bg-red-700 text-white py-6 text-lg font-semibold rounded-lg shadow-lg transition-all">
                    <MessageCircle className="mr-2 w-5 h-5" />
                    Order Now on Messenger
                  </Button>
                </a>
                <a 
                  href="tel:01635545377"
                  className="block"
                >
                  <Button variant="outline" className="w-full border-primary text-primary hover:bg-red-50 py-6 text-lg font-semibold rounded-lg transition-all">
                    <Phone className="mr-2 w-5 h-5" />
                    Call to Order: 01635545377
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Social Proof */}
      <section className="py-16 md:py-24 bg-white border-t border-border">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              What Our Customers Are Saying
            </h2>
            <p className="text-gray-600 text-lg">Join thousands of satisfied tea lovers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic text-lg">
                "One of the best i have ever tested!"
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">Shohan Al Mamun</p>
                <p className="text-sm text-muted-foreground">Assistant Manager, Jalalabad Gas</p>
              </div>
            </Card>

            {/* Testimonial 2 */}
            <Card className="p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic text-lg">
                "এক কথায় অসাধারন"
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">TAHIYA TABASSUM</p>
                <p className="text-sm text-muted-foreground">Medical Officer, Central Hospital Limited</p>
              </div>
            </Card>

            {/* Testimonial 3 */}
            <Card className="p-6 border border-border shadow-sm hover:shadow-md transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                ))}
              </div>
              <p className="text-gray-700 mb-4 italic text-lg">
                "Indeed, it is the best Sylheti garden tea I have ever tasted! Totally love the mystic aroma and gentle color..."
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">KHADIZATUL KOBRA NAHIN</p>
                <p className="text-sm text-muted-foreground">Climate Change Expert, WaterAid</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Section 5: The Ibtihaj Difference */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container max-w-3xl mx-auto">
          <div className="space-y-12">
            {/* First Story */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-primary">
                Our Passion, Your Perfect Cup
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Ibtihaj began with a single mission: to bring the true, authentic taste of premium black tea to Bangladesh. We spent years sourcing the perfect single-origin leaves from the finest gardens, ensuring every batch meets our exacting standards.
              </p>
            </div>

            {/* Divider */}
            <div className="h-px bg-border"></div>

            {/* Second Story */}
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold text-primary">
                Tired of Ordinary Tea? Taste the Difference.
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Most black teas are mass-produced, resulting in a bitter, flat taste. Ibtihaj is different. We use only the finest signature flush leaves, hand-picked at their peak, to deliver a smooth, rich, and aromatic experience that commercial teas simply can't match. Once you taste Ibtihaj, you'll never go back.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Footer */}
      <footer className="bg-white border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Logo & Brand */}
            <div>
              <h3 className="text-2xl font-bold text-primary mb-2">Ibtihaj</h3>
              <p className="text-gray-600">Premium Tea from Bangladesh</p>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Follow Us</h4>
              <a 
                href="https://www.facebook.com/ibtihaj" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:text-red-700 transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Follow Us on Facebook</span>
              </a>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <a 
                href="tel:01635545377"
                className="text-primary hover:text-red-700 transition-colors flex items-center gap-2"
              >
                <Phone className="w-5 h-5" />
                Support Hotline: 01635545377
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-border pt-8 text-center text-gray-600">
            <p>&copy; 2025 Ibtihaj. All Rights Reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
