import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useRef, useState } from "react";
import { 
  Truck, 
  Leaf, 
  Shield, 
  RotateCcw,
  MessageCircle,
  Phone,
  Star,
  Menu,
  X,
  ShoppingCart
} from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { CartSidePanel } from "@/components/CartSidePanel";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartPanelOpen, setCartPanelOpen] = useState(false);
  const { getCartCount } = useCart();
  const productSectionRef = useRef<HTMLDivElement>(null);
  const reviewsSectionRef = useRef<HTMLDivElement>(null);
  const storySectionRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  const scrollToProducts = () => {
    productSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const scrollToReviews = () => {
    reviewsSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const scrollToStory = () => {
    storySectionRef.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  const scrollToFooter = () => {
    footerRef.current?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container flex items-center justify-between py-3">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center hover:opacity-90 transition-opacity">
            <img src="/ibtihaj-logo.png" alt="Ibtihaj Logo" className="h-12 md:h-14 w-auto" />
          </a>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={scrollToProducts} className="text-foreground hover:text-primary transition-colors font-medium">Shop</button>
            <button onClick={scrollToReviews} className="text-foreground hover:text-primary transition-colors font-medium">Reviews</button>
            <button onClick={scrollToStory} className="text-foreground hover:text-primary transition-colors font-medium">Our Story</button>
            <button onClick={scrollToFooter} className="text-foreground hover:text-primary transition-colors font-medium">Contact</button>
            <a href="https://m.me/Ibtihaj.store" target="_blank" rel="noopener noreferrer" className="ml-4">
              <Button className="bg-accent hover:bg-yellow-600 text-accent-foreground px-6 py-2 font-semibold rounded-lg transition-all">
                Order Now
              </Button>
            </a>
          </div>

          {/* Shopping Cart Icon */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCartPanelOpen(true)}
              className="relative p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingCart className="w-6 h-6" />
              {getCartCount() > 0 && (
                <span className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border py-4">
            <div className="container flex flex-col gap-4">
              <button onClick={scrollToProducts} className="text-left text-foreground hover:text-primary transition-colors font-medium py-2">Shop</button>
              <button onClick={scrollToReviews} className="text-left text-foreground hover:text-primary transition-colors font-medium py-2">Reviews</button>
              <button onClick={scrollToStory} className="text-left text-foreground hover:text-primary transition-colors font-medium py-2">Our Story</button>
              <button onClick={scrollToFooter} className="text-left text-foreground hover:text-primary transition-colors font-medium py-2">Contact</button>
            </div>
          </div>
        )}
      </nav>

      {/* Section 1: Hero Section */}
      <section className="relative py-20 md:py-40 bg-cover bg-center" style={{ backgroundImage: 'url(/hero-background.png)', backgroundAttachment: 'fixed' }}>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative container max-w-4xl mx-auto text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
            The Tea that Tells the Tale of Bangladesh.
          </h1>
          <p className="text-lg md:text-xl text-white mb-8 leading-relaxed max-w-2xl mx-auto drop-shadow-md">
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
              <div>
                <h3 className="text-lg font-semibold text-primary mb-3">200g Sample Pack</h3>
                <div className="bg-white rounded-lg p-8 shadow-md border border-border">
                  <img src="/200g-packaging.png" alt="200g Ibtihaj Tea Packaging" className="w-full h-auto rounded-lg object-cover" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-primary mb-3">500g Family Pack</h3>
                <div className="bg-white rounded-lg p-8 shadow-md border border-border">
                  <img src="/500g-packaging.png" alt="500g Ibtihaj Tea Packaging" className="w-full h-auto rounded-lg object-cover" />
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

              {/* Pricing with Add to Cart */}
              <div className="bg-white rounded-lg p-6 border border-border space-y-4">
                <h3 className="text-xl font-semibold text-foreground">Available Sizes & Pricing</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <div>
                      <span className="text-lg font-medium">200g (Sample Pack)</span>
                      <p className="text-sm text-muted-foreground">200 BDT</p>
                    </div>
                    <Button 
                      onClick={() => {
                        useCart().addToCart({
                          name: "Ibtihaj Signature Flush Tea",
                          size: "200g",
                          price: 200
                        });
                        setCartPanelOpen(true);
                      }}
                      className="bg-accent hover:bg-yellow-600 text-accent-foreground px-4 py-2 font-semibold rounded-lg transition-all"
                    >
                      Add to Cart
                    </Button>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-lg font-medium">500g (Family Pack)</span>
                      <p className="text-sm text-muted-foreground">450 BDT</p>
                    </div>
                    <Button 
                      onClick={() => {
                        useCart().addToCart({
                          name: "Ibtihaj Signature Flush Tea",
                          size: "500g",
                          price: 450
                        });
                        setCartPanelOpen(true);
                      }}
                      className="bg-accent hover:bg-yellow-600 text-accent-foreground px-4 py-2 font-semibold rounded-lg transition-all"
                    >
                      Add to Cart
                    </Button>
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
                    <span className="text-gray-700">Less Tea More Taste</span>
                  </li>
                </ul>
              </div>

              {/* Order Buttons */}
              <div className="space-y-3 pt-4">
                <a 
                  href="https://m.me/Ibtihaj.store" 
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
      <section ref={reviewsSectionRef} className="py-16 md:py-24 bg-white border-t border-border">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
              What Our Customers Are Saying
            </h2>
            <p className="text-gray-600 text-lg">Join thousands of satisfied tea lovers</p>
          </div>

          <div className="overflow-x-auto pb-4 -mx-4 px-4">
            <style>{`
              @keyframes scroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(calc(-100% - 24px)); }
              }
              .carousel-container {
                animation: scroll 30s linear infinite;
              }
              .carousel-container:hover {
                animation-play-state: paused;
              }
            `}</style>
            <div className="carousel-container flex gap-6 min-w-max">
              {/* Testimonial 1 */}
              <Card className="p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex-shrink-0 w-80">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic text-lg">
                  "Amazing flavour, Thank you Ibtihaj."
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">Farzana Nishe</p>
                  <p className="text-sm text-muted-foreground">Manager, Fiber at Home LTD.</p>
                </div>
              </Card>

              {/* Testimonial 2 */}
              <Card className="p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex-shrink-0 w-80">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic text-lg">
                  "Great liquor and fragrance to keep my mood fresh all the day long !!!"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">MD. Raisul Islam Rabbi</p>
                  <p className="text-sm text-muted-foreground">Senior Officer, WOORI Bank Bangladesh</p>
                </div>
              </Card>

              {/* Testimonial 3 */}
              <Card className="p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex-shrink-0 w-80">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic text-lg">
                  "This product offers great quality tea with an attractive aroma. Highly recommended. Best quality I have ever had."
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">Anup Aich</p>
                  <p className="text-sm text-muted-foreground">Assistant Engineer, DPDC</p>
                </div>
              </Card>

              {/* Testimonial 4 */}
              <Card className="p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex-shrink-0 w-80">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic text-lg">
                  "The flavour is very pleasant, brilliantly executed and incredibly refreshing. Best tea in Bangladesh."
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">Foysal Ahmed</p>
                  <p className="text-sm text-muted-foreground">TSO, IFIC BANK</p>
                </div>
              </Card>

              {/* Testimonial 5 */}
              <Card className="p-6 border border-border shadow-sm hover:shadow-md transition-shadow flex-shrink-0 w-80">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic text-lg">
                  "ইবতিহাজ এর চা টা বেশ ভাল লেগেছে। চা পাতা কম লাগে আর খেতেও ভাল ইনশাল্লাহ। আল্লাহ তোমাদের ব্রান্ডকে ভালভাবে এগিয়ে নিয়ে যাক।"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-foreground">Mahbubur Rahman Chowdhury</p>
                  <p className="text-sm text-muted-foreground">Chevron Bangladesh</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: The Ibtihaj Difference */}
      <section ref={storySectionRef} className="py-16 md:py-24 bg-background">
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
      <footer ref={footerRef} className="bg-white border-t border-border py-12">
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
              <div className="space-y-3">
                <a 
                  href="https://www.facebook.com/Ibtihaj.store" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary hover:text-red-700 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span>Facebook</span>
                </a>
                <a 
                  href="https://www.instagram.com/ibtihajtea" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-primary hover:text-red-700 transition-colors"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069-3.204 0-3.584-.012-4.849-.069-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z"/>
                  </svg>
                  <span>Instagram</span>
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <div className="space-y-3">
                <a 
                  href="tel:01635545377"
                  className="text-primary hover:text-red-700 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call: 01635545377
                </a>
                <a 
                  href="https://wa.me/8801635545377"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-red-700 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.946 1.23l-.356.192-3.68-.967.992 3.622-.235.374a9.86 9.86 0 .001 15.02c1.307 1.307 3.056 2.027 4.914 2.027.822 0 1.646-.125 2.445-.369l.355-.192 3.698.967-.992-3.622.236-.374a9.86 9.86 0 00.001-15.02 9.87 9.87 0 00-4.773-1.286m5.064 18.915h-.002a11.852 11.852 0 01-5.359-1.288l-.385-.214-3.996.851 1.068-3.898-.235-.374a11.856 11.856 0 01-1.798-5.926c0-6.554 5.338-11.892 11.892-11.892 3.172 0 6.158 1.236 8.41 3.488 2.252 2.252 3.488 5.238 3.488 8.41 0 6.554-5.338 11.892-11.892 11.892"/>
                  </svg>
                  WhatsApp: 01635545377
                </a>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-border pt-8 text-center text-gray-600">
            <p>&copy; 2025 Ibtihaj. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* Cart Side Panel */}
      <CartSidePanel isOpen={cartPanelOpen} onClose={() => setCartPanelOpen(false)} />
    </div>
  );
}
