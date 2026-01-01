'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type CalcMode = 'percentOf' | 'isWhatPercentOf' | 'percentIncrease' | 'discount' | 'salesTax';

export default function PercentageCalculatorPage() {
  const [mode, setMode] = useState<CalcMode>('percentOf');
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const formatCurrency = (value: number) => {
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  };
  
  const calculate = () => {
    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);

    if (isNaN(num1) || isNaN(num2)) {
      setError('Please enter valid numbers for all fields.');
      setResult(null);
      return;
    }
    
    if (num1 < 0 || num2 < 0) {
      setError('Please enter positive values.');
      setResult(null);
      return;
    }
    
    setError(null);
    let res;

    switch (mode) {
      case 'percentOf':
        res = (num1 / 100) * num2;
        setResult(`${num1}% of ${num2.toLocaleString()} is ${res.toLocaleString()}`);
        break;
      case 'isWhatPercentOf':
        if (num2 === 0) {
          setError('Cannot divide by zero.');
          return;
        }
        res = (num1 / num2) * 100;
        setResult(`${num1.toLocaleString()} is ${res.toFixed(2)}% of ${num2.toLocaleString()}`);
        break;
      case 'percentIncrease':
        if (num1 === 0) {
            setError('Cannot calculate increase from an initial value of zero.');
            return;
        }
        res = ((num2 - num1) / num1) * 100;
        setResult(`From ${num1.toLocaleString()} to ${num2.toLocaleString()} is a ${res.toFixed(2)}% ${res >= 0 ? 'increase' : 'decrease'}.`);
        break;
      case 'discount':
        const saved = (num2 / 100) * num1;
        const finalPrice = num1 - saved;
        setResult(`A ${num2}% discount on ${formatCurrency(num1)} results in a final price of ${formatCurrency(finalPrice)}. You save ${formatCurrency(saved)}.`);
        break;
      case 'salesTax':
        const tax = (num2 / 100) * num1;
        const totalPrice = num1 + tax;
        setResult(`With a ${num2}% sales tax, the total for an item priced at ${formatCurrency(num1)} is ${formatCurrency(totalPrice)} (tax amount: ${formatCurrency(tax)}).`);
        break;
    }
  };
  
  const renderInputs = () => {
    switch(mode) {
        case 'percentOf':
            return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="space-y-2">
                        <Label htmlFor="val1">What is</Label>
                        <Input id="val1" type="number" placeholder="e.g., 15" value={val1} onChange={(e) => setVal1(e.target.value)} />
                    </div>
                    <p className="text-center text-muted-foreground font-semibold">% of</p>
                    <div className="space-y-2">
                        <Label htmlFor="val2">Total Value</Label>
                        <Input id="val2" type="number" placeholder="e.g., 500" value={val2} onChange={(e) => setVal2(e.target.value)} />
                    </div>
                </div>
            )
        case 'isWhatPercentOf':
            return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="space-y-2">
                        <Label htmlFor="val1">Value</Label>
                        <Input id="val1" type="number" placeholder="e.g., 75" value={val1} onChange={(e) => setVal1(e.target.value)} />
                    </div>
                    <p className="text-center text-muted-foreground">is what percent of</p>
                    <div className="space-y-2">
                        <Label htmlFor="val2">Total Value</Label>
                        <Input id="val2" type="number" placeholder="e.g., 300" value={val2} onChange={(e) => setVal2(e.target.value)} />
                    </div>
                </div>
            )
        case 'percentIncrease':
             return (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                    <div className="space-y-2">
                        <Label htmlFor="val1">Initial Value</Label>
                        <Input id="val1" type="number" placeholder="e.g., 100" value={val1} onChange={(e) => setVal1(e.target.value)} />
                    </div>
                    <p className="text-center text-muted-foreground">is what percentage change from</p>
                    <div className="space-y-2">
                        <Label htmlFor="val2">Final Value</Label>
                        <Input id="val2" type="number" placeholder="e.g., 150" value={val2} onChange={(e) => setVal2(e.target.value)} />
                    </div>
                </div>
            )
        case 'discount':
             return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="val1">Original Price ($)</Label>
                        <Input id="val1" type="number" placeholder="e.g., 120" value={val1} onChange={(e) => setVal1(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="val2">Discount (%)</Label>
                        <Input id="val2" type="number" placeholder="e.g., 25" value={val2} onChange={(e) => setVal2(e.target.value)} />
                    </div>
                </div>
            )
        case 'salesTax':
             return (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="val1">Amount (pre-tax, $)</Label>
                        <Input id="val1" type="number" placeholder="e.g., 100" value={val1} onChange={(e) => setVal1(e.target.value)} />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="val2">Tax Rate (%)</Label>
                        <Input id="val2" type="number" placeholder="e.g., 8.5" value={val2} onChange={(e) => setVal2(e.target.value)} />
                    </div>
                </div>
            )
    }
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Percentage Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Quickly solve various percentage, tax, and discount problems.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Calculator</CardTitle>
            <CardDescription>Choose a calculation mode and enter your values.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Mode</Label>
              <Select value={mode} onValueChange={(v) => setMode(v as CalcMode)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select calculation type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percentOf">What is X% of Y?</SelectItem>
                  <SelectItem value="isWhatPercentOf">X is what percent of Y?</SelectItem>
                  <SelectItem value="percentIncrease">Percentage increase/decrease</SelectItem>
                  <SelectItem value="discount">Discount Calculator</SelectItem>
                  <SelectItem value="salesTax">Sales Tax Calculator</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {renderInputs()}

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button onClick={calculate} className="w-full">Calculate</Button>

            {result && !error && (
              <div className="rounded-lg border bg-muted p-4 text-center">
                <p className="text-sm font-medium text-muted-foreground">Result</p>
                <p className="text-xl font-bold sm:text-2xl">{result}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
