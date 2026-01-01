'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Eraser } from 'lucide-react';

export default function ScientificCalculatorPage() {
  const [display, setDisplay] = useState('');
  const [result, setResult] = useState('');
  const { toast } = useToast();

  const handleButtonClick = (value: string) => {
    if (result) {
        setDisplay(result + value);
        setResult('');
    } else {
        setDisplay(display + value);
    }
  };

  const handleClear = () => {
    setDisplay('');
    setResult('');
  };

  const handleBackspace = () => {
    if(result) {
        handleClear();
        return;
    }
    setDisplay(display.slice(0, -1));
  };
  
  const handleCalculate = () => {
    if (!display) return;
    try {
        // A slightly safer eval by replacing functions with Math equivalents.
        const evalFriendlyExpression = display
            .replace(/√/g, 'Math.sqrt')
            .replace(/\^/g, '**')
            .replace(/sin/g, 'Math.sin')
            .replace(/cos/g, 'Math.cos')
            .replace(/tan/g, 'Math.tan')
            .replace(/log/g, 'Math.log10')
            .replace(/ln/g, 'Math.log')
            .replace(/π/g, 'Math.PI')
            .replace(/e/g, 'Math.E');

        const calcResult = new Function('return ' + evalFriendlyExpression)();
        if(isNaN(calcResult) || !isFinite(calcResult)) {
            throw new Error("Invalid calculation");
        }
        setResult(String(calcResult));
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Calculation Error',
        description: 'The expression is invalid. Please check your input.',
      });
      setResult('Error');
    }
  };

  const buttons = [
    '(', ')', 'sin', 'cos', 'tan',
    '7', '8', '9', '/', '√',
    '4', '5', '6', '*', '^',
    '1', '2', '3', '-', 'log',
    '0', '.', 'π', '+', 'ln',
    'e'
  ];

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-md">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Scientific Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Perform standard and scientific calculations.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Calculator</CardTitle>
            <CardDescription>Enter your expression using the buttons below.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 space-y-2">
              <Input
                type="text"
                readOnly
                value={display || "0"}
                className="h-12 text-right text-2xl font-mono bg-muted"
                aria-label="Calculator display"
              />
              {result && <p className="h-8 text-right text-xl font-mono text-muted-foreground truncate" aria-label="Calculator result">={result}</p>}
            </div>

            <div className="grid grid-cols-5 gap-2">
              {buttons.map((btn) => (
                <Button key={btn} variant="outline" size="lg" className="text-lg" onClick={() => handleButtonClick(btn)}>
                  {btn}
                </Button>
              ))}
               <Button variant="destructive" size="lg" className="col-span-2 text-lg" onClick={handleClear}>C</Button>
               <Button variant="secondary" size="lg" onClick={handleBackspace}><Eraser/></Button>
               <Button size="lg" className="col-span-2 text-lg" onClick={handleCalculate}>=</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
