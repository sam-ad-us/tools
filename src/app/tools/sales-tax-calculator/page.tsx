'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function SalesTaxCalculatorPage() {
  const [amount, setAmount] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [result, setResult] = useState<{ taxAmount: number; totalAmount: number } | null>(null);

  const calculateTax = () => {
    const numAmount = parseFloat(amount);
    const numTaxRate = parseFloat(taxRate);

    if (isNaN(numAmount) || isNaN(numTaxRate) || numAmount < 0 || numTaxRate < 0) {
      setResult(null);
      alert("Please enter valid positive numbers for amount and tax rate.");
      return;
    }

    const taxAmount = (numAmount * numTaxRate) / 100;
    const totalAmount = numAmount + taxAmount;

    setResult({ taxAmount, totalAmount });
  };
  
  const formatCurrency = (value: number) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Sales Tax Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Easily calculate the sales tax on a purchase.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Tax Calculation</CardTitle>
            <CardDescription>Enter the pre-tax amount and the tax rate.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="amount">Amount (pre-tax)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="e.g., 100"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tax-rate">Tax Rate (%)</Label>
                <Input
                  id="tax-rate"
                  type="number"
                  placeholder="e.g., 8.5"
                  value={taxRate}
                  onChange={(e) => setTaxRate(e.target.value)}
                />
              </div>
            </div>
            
            <Button onClick={calculateTax} className="w-full">Calculate Tax</Button>

            {result && (
              <div className="space-y-4">
                <div className="rounded-lg border bg-muted p-4 text-center">
                    <p className="text-sm font-medium text-muted-foreground">Total Amount (including tax)</p>
                    <p className="text-4xl font-bold">{formatCurrency(result.totalAmount)}</p>
                </div>
                 <div className="rounded-lg border bg-background p-3 text-center">
                    <p className="text-sm font-medium text-muted-foreground">Sales Tax Amount</p>
                    <p className="text-xl font-semibold">{formatCurrency(result.taxAmount)}</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
