import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { formatCurrency, parsePrice } from '@/lib/money';
import { Calculator, Heart } from 'lucide-react';

const DISCOUNT_OPTIONS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 95];

function App() {
  const [originalPrice, setOriginalPrice] = useState<string>('');
  const [taxRate, setTaxRate] = useState<string>('0');
  const [selectedDiscount, setSelectedDiscount] = useState<number | null>(null);
  const [validationError, setValidationError] = useState<string>('');

  const handlePriceChange = (value: string) => {
    setOriginalPrice(value);
    setValidationError('');
  };

  const handleTaxRateChange = (value: string) => {
    setTaxRate(value);
  };

  const handleDiscountClick = (discount: number) => {
    const price = parsePrice(originalPrice);
    const tax = parsePrice(taxRate);

    if (price === null || price < 0) {
      setValidationError('Please enter a valid price (e.g., 19.99)');
      setSelectedDiscount(null);
      return;
    }

    if (tax === null || tax < 0 || tax > 100) {
      setValidationError('Please enter a valid tax rate between 0 and 100');
      setSelectedDiscount(null);
      return;
    }

    setValidationError('');
    setSelectedDiscount(discount);
  };

  const calculateResults = () => {
    if (selectedDiscount === null) return null;

    const price = parsePrice(originalPrice);
    const tax = parsePrice(taxRate);

    if (price === null || tax === null) return null;

    const discountRate = selectedDiscount / 100;
    const discountedSubtotal = price * (1 - discountRate);
    const taxAmount = discountedSubtotal * (tax / 100);
    const finalTotal = discountedSubtotal + taxAmount;

    return {
      discountedSubtotal,
      taxAmount,
      finalTotal,
    };
  };

  const results = calculateResults();
  const parsedOriginalPrice = parsePrice(originalPrice) || 0;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent">
              <Calculator className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Discount Calculator</h1>
              <p className="text-sm text-muted-foreground">Calculate savings with tax</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto space-y-8">
          {/* Input Section */}
          <Card>
            <CardHeader>
              <CardTitle>Item Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="original-price">Original Price</Label>
                <Input
                  id="original-price"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0.00"
                  value={originalPrice}
                  onChange={(e) => handlePriceChange(e.target.value)}
                  className="text-lg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tax-rate">Tax Rate (%)</Label>
                <Input
                  id="tax-rate"
                  type="number"
                  step="0.01"
                  min="0"
                  max="100"
                  placeholder="0"
                  value={taxRate}
                  onChange={(e) => handleTaxRateChange(e.target.value)}
                  className="text-lg"
                />
              </div>

              {validationError && (
                <div className="rounded-lg bg-destructive/10 border border-destructive/20 p-3">
                  <p className="text-sm text-destructive font-medium">{validationError}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Discount Options */}
          <Card>
            <CardHeader>
              <CardTitle>Select Discount</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {DISCOUNT_OPTIONS.map((discount) => (
                  <Button
                    key={discount}
                    variant={selectedDiscount === discount ? 'default' : 'outline'}
                    size="lg"
                    onClick={() => handleDiscountClick(discount)}
                    className="h-16 text-base font-semibold transition-all hover:scale-105"
                  >
                    {discount}% off
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          {results && selectedDiscount !== null && (
            <Card className="border-2 border-accent">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span>Calculation Results</span>
                  <span className="text-sm font-normal text-muted-foreground">
                    ({selectedDiscount}% discount applied)
                  </span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Original Price:</span>
                    <span className="font-medium">{formatCurrency(parsedOriginalPrice)}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Discount ({selectedDiscount}%):</span>
                    <span className="font-medium text-accent-foreground">
                      -{formatCurrency(parsedOriginalPrice * (selectedDiscount / 100))}
                    </span>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Discounted Subtotal:</span>
                    <span className="font-semibold">{formatCurrency(results.discountedSubtotal)}</span>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Tax ({parsePrice(taxRate) || 0}%):</span>
                    <span className="font-medium">{formatCurrency(results.taxAmount)}</span>
                  </div>

                  <Separator className="my-4" />

                  <div className="flex justify-between items-center bg-accent/20 rounded-lg p-4">
                    <span className="text-lg font-bold">Final Total:</span>
                    <span className="text-2xl font-bold text-accent-foreground">
                      {formatCurrency(results.finalTotal)}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <footer className="border-t border-border bg-card mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>© {new Date().getFullYear()} Discount Calculator</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              Built with <Heart className="h-4 w-4 text-red-500 fill-red-500" /> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'discount-calculator'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:text-foreground transition-colors underline"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
