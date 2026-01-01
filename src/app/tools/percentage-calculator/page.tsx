'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function PercentageCalculatorPage() {
  const [mode, setMode] = useState('percentOf');
  const [val1, setVal1] = useState('');
  const [val2, setVal2] = useState('');
  const [result, setResult] = useState<string | null>(null);

  const calculate = () => {
    const num1 = parseFloat(val1);
    const num2 = parseFloat(val2);

    if (isNaN(num1) || isNaN(num2)) {
      setResult('Please enter valid numbers.');
      return;
    }

    let res;
    switch (mode) {
      case 'percentOf':
        res = (num1 / 100) * num2;
        setResult(`${num1}% of ${num2} is ${res.toLocaleString()}`);
        break;
      case 'isWhatPercentOf':
        if (num2 === 0) {
          setResult('Cannot divide by zero.');
          return;
        }
        res = (num1 / num2) * 100;
        setResult(`${num1} is ${res.toFixed(2)}% of ${num2}`);
        break;
      case 'percentIncrease':
        if (num1 === 0) {
            setResult('Cannot calculate increase from zero.');
            return;
        }
        res = ((num2 - num1) / num1) * 100;
        setResult(`From ${num1} to ${num2} is a ${res.toFixed(2)}% ${res >= 0 ? 'increase' : 'decrease'}.`);
        break;
    }
  };
  
  const renderInputs = () => {
    switch(mode) {
        case 'percentOf':
            return (
                <>
                    <div className="space-y-2">
                        <Label htmlFor="val1">What is</Label>
                        <Input id="val1" type="number" placeholder="e.g., 15" value={val1} onChange={(e) => setVal1(e.target.value)} />
                    </div>
                    <div className="flex items-center justify-center pt-6 text-muted-foreground">
                        <span className="text-2xl font-bold">%</span>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="val2">of</Label>
                        <Input id="val2" type="number" placeholder="e.g., 500" value={val2} onChange={(e) => setVal2(e.target.value)} />
                    </div>
                </>
            )
        case 'isWhatPercentOf':
            return (
                <>
                    <div className="space-y-2">
                        <Label htmlFor="val1">Value</Label>
                        <Input id="val1" type="number" placeholder="e.g., 75" value={val1} onChange={(e) => setVal1(e.target.value)} />
                    </div>
                     <div className="flex items-center justify-center pt-6 text-muted-foreground">
                        <span className="text-sm">is what percent of</span>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="val2">Total Value</Label>
                        <Input id="val2" type="number" placeholder="e.g., 300" value={val2} onChange={(e) => setVal2(e.target.value)} />
                    </div>
                </>
            )
        case 'percentIncrease':
             return (
                <>
                    <div className="space-y-2">
                        <Label htmlFor="val1">Initial Value</Label>
                        <Input id="val1" type="number" placeholder="e.g., 100" value={val1} onChange={(e) => setVal1(e.target.value)} />
                    </div>
                     <div className="flex items-center justify-center pt-6 text-muted-foreground">
                        <span className="text-sm">to</span>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="val2">Final Value</Label>
                        <Input id="val2" type="number" placeholder="e.g., 150" value={val2} onChange={(e) => setVal2(e.target.value)} />
                    </div>
                </>
            )
    }
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Percentage Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Quickly solve various percentage problems.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Calculator</CardTitle>
            <CardDescription>Choose a calculation mode and enter your values.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Mode</Label>
              <Select value={mode} onValueChange={setMode}>
                <SelectTrigger>
                  <SelectValue placeholder="Select calculation type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="percentOf">What is X% of Y?</SelectItem>
                  <SelectItem value="isWhatPercentOf">X is what percent of Y?</SelectItem>
                  <SelectItem value="percentIncrease">Percentage increase/decrease</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-3">
              {renderInputs()}
            </div>

            <Button onClick={calculate} className="w-full">Calculate</Button>

            {result && (
              <div className="rounded-lg border bg-muted p-4 text-center">
                <p className="text-sm font-medium text-muted-foreground">Result</p>
                <p className="text-2xl font-bold">{result}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}