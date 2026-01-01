'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function DiscountCalculatorPage() {
  const [originalPrice, setOriginalPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [result, setResult] = useState<{ finalPrice: number; amountSaved: number } | null>(null);

  const calculateDiscount = () => {
    const price = parseFloat(originalPrice);
    const disc = parseFloat(discount);

    if (isNaN(price) || isNaN(disc) || price < 0 || disc < 0) {
      setResult(null);
      alert("Please enter valid positive numbers for price and discount.");
      return;
    }

    const amountSaved = (price * disc) / 100;
    const finalPrice = price - amountSaved;

    setResult({ finalPrice, amountSaved });
  };
  
  const formatCurrency = (value: number) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Discount Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Find the final price after applying a discount.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Calculate Discount</CardTitle>
            <CardDescription>Enter the original price and discount percentage.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="original-price">Original Price</Label>
                <Input
                  id="original-price"
                  type="number"
                  placeholder="e.g., 120"
                  value={originalPrice}
                  onChange={(e) => setOriginalPrice(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="discount">Discount (%)</Label>
                <Input
                  id="discount"
                  type="number"
                  placeholder="e.g., 25"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                />
              </div>
            </div>
            
            <Button onClick={calculateDiscount} className="w-full">Calculate Final Price</Button>

            {result && (
              <div className="space-y-4">
                <div className="rounded-lg border bg-muted p-4 text-center">
                    <p className="text-sm font-medium text-muted-foreground">Final Price</p>
                    <p className="text-4xl font-bold">{formatCurrency(result.finalPrice)}</p>
                </div>
                 <div className="rounded-lg border bg-background p-3 text-center">
                    <p className="text-sm font-medium text-muted-foreground">You Saved</p>
                    <p className="text-xl font-semibold">{formatCurrency(result.amountSaved)}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
