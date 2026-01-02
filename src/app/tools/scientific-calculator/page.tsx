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
    if (result && !['+', '-', '*', '/', '^'].includes(value)) {
        setDisplay(value);
        setResult('');
    } else if (result && ['+', '-', '*', '/', '^'].includes(value)) {
        setDisplay(result + value);
        setResult('');
    }
    else {
        setDisplay(display + value);
    }
  };

  const handleFunctionClick = (func: string) => {
    setDisplay(display + func + '(');
  }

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
        const sanitized = display
            .replace(/\^/g, '**')
            .replace(/√/g, 'Math.sqrt')
            .replace(/sin\(/g, 'Math.sin(Math.PI/180 *')
            .replace(/cos\(/g, 'Math.cos(Math.PI/180 *')
            .replace(/tan\(/g, 'Math.tan(Math.PI/180 *')
            .replace(/asin\(/g, '(180/Math.PI * Math.asin(')
            .replace(/acos\(/g, '(180/Math.PI * Math.acos(')
            .replace(/atan\(/g, '(180/Math.PI * Math.atan(')
            .replace(/sinh\(/g, 'Math.sinh(')
            .replace(/cosh\(/g, 'Math.cosh(')
            .replace(/tanh\(/g, 'Math.tanh(')
            .replace(/log\(/g, 'Math.log10(')
            .replace(/ln\(/g, 'Math.log(')
            .replace(/π/g, 'Math.PI')
            .replace(/e/g, 'Math.E')
            .replace(/cbrt\(/g, 'Math.cbrt(');

        const calcResult = new Function('return ' + sanitized)();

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
    {label: 'sin', type: 'func'}, {label: 'cos', type: 'func'}, {label: 'tan', type: 'func'}, {label: 'log', type: 'func'}, {label: 'ln', type: 'func'},
    {label: 'asin', type: 'func'}, {label: 'acos', type: 'func'}, {label: 'atan', type: 'func'}, {label: '(', type: 'op'}, {label: ')', type: 'op'},
    {label: 'sinh', type: 'func'}, {label: 'cosh', type: 'func'}, {label: 'tanh', type: 'func'}, {label: 'π', type: 'const'}, {label: 'e', type: 'const'},
    {label: '7', type: 'num'}, {label: '8', type: 'num'}, {label: '9', type: 'num'}, {label: '/', type: 'op'}, {label: '√', type: 'op'},
    {label: '4', type: 'num'}, {label: '5', type: 'num'}, {label: '6', type: 'num'}, {label: '*', type: 'op'}, {label: '^', type: 'op'},
    {label: '1', type: 'num'}, {label: '2', type: 'num'}, {label: '3', type: 'num'}, {label: '-', type: 'op'}, {label: 'cbrt', type: 'func'},
    {label: '0', type: 'num'}, {label: '.', type: 'op'}, {label: '+', type: 'op'}
  ];

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-lg">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Scientific Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Perform a wide range of scientific and mathematical calculations.</p>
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
                className="h-14 text-right text-3xl font-mono bg-muted"
                aria-label="Calculator display"
              />
              {result && <p className="h-10 text-right text-2xl font-mono text-muted-foreground truncate" aria-label="Calculator result">={result}</p>}
            </div>

            <div className="grid grid-cols-5 gap-2">
              {buttons.map(({label, type}) => (
                <Button key={label} variant="outline" size="lg" className="text-base" onClick={() => type === 'func' ? handleFunctionClick(label) : handleButtonClick(label)}>
                  {label}
                </Button>
              ))}
               <Button variant="destructive" size="lg" className="text-lg" onClick={handleClear}>C</Button>
               <Button variant="secondary" size="lg" onClick={handleBackspace}><Eraser/></Button>
               <Button size="lg" className="col-span-2 text-lg" onClick={handleCalculate}>=</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
