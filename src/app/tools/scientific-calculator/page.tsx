'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Eraser } from 'lucide-react';
import { BlockMath, InlineMath } from 'react-katex';

export default function ScientificCalculatorPage() {
  const [expression, setExpression] = useState('');
  const [result, setResult] = useState('');
  const { toast } = useToast();

  const handleButtonClick = (value: string) => {
    if (result) {
        if (['+', '-', '*', '/', '^'].includes(value)) {
            setExpression(result + value);
        } else {
            setExpression(value);
        }
        setResult('');
    } else {
        setExpression(prev => prev + value);
    }
  };

  const handleFunctionClick = (func: string) => {
    setExpression(prev => prev + func);
  };
  
  const handleClear = () => {
    setExpression('');
    setResult('');
  };

  const handleBackspace = () => {
    if (result) {
      handleClear();
      return;
    }
    setExpression(prev => prev.slice(0, -1));
  };
  
  const handleCalculate = () => {
    if (!expression) return;
    try {
        // This is a simplified parser and should be replaced with a robust math library for a real product
        const sanitized = expression
            .replace(/\^/g, '**')
            .replace(/√/g, 'Math.sqrt')
            .replace(/sin\(([^)]*)\)/g, 'Math.sin(Math.PI/180 * $1)')
            .replace(/cos\(([^)]*)\)/g, 'Math.cos(Math.PI/180 * $1)')
            .replace(/tan\(([^)]*)\)/g, 'Math.tan(Math.PI/180 * $1)')
            .replace(/arcsin\(([^)]*)\)/g, '(180/Math.PI * Math.asin($1))')
            .replace(/arccos\(([^)]*)\)/g, '(180/Math.PI * Math.acos($1))')
            .replace(/arctan\(([^)]*)\)/g, '(180/Math.PI * Math.atan($1))')
            .replace(/sinh\(([^)]*)\)/g, 'Math.sinh($1)')
            .replace(/cosh\(([^)]*)\)/g, 'Math.cosh($1)')
            .replace(/tanh\(([^)]*)\)/g, 'Math.tanh($1)')
            .replace(/log\(([^)]*)\)/g, 'Math.log10($1)')
            .replace(/ln\(([^)]*)\)/g, 'Math.log($1)')
            .replace(/π/g, 'Math.PI')
            .replace(/e/g, 'Math.E')
            .replace(/\\cbrt{([^}]*)}/g, 'Math.cbrt($1)');

        const calcResult = new Function('return ' + sanitized)();

        if (isNaN(calcResult) || !isFinite(calcResult)) {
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
    {label: 'sin(', latex: '\\sin(', type: 'func'}, {label: 'cos(', latex: '\\cos(', type: 'func'}, {label: 'tan(', latex: '\\tan(', type: 'func'}, {label: 'log(', latex: '\\log(', type: 'func'}, {label: 'ln(', latex: '\\ln(', type: 'func'},
    {label: 'asin(', latex: '\\arcsin(', type: 'func'}, {label: 'acos(', latex: '\\arccos(', type: 'func'}, {label: 'atan(', latex: '\\arctan(', type: 'func'}, {label: '(', latex: '(', type: 'op'}, {label: ')', latex: ')', type: 'op'},
    {label: 'sinh(', latex: '\\sinh(', type: 'func'}, {label: 'cosh(', latex: '\\cosh(', type: 'func'}, {label: 'tanh(', latex: '\\tanh(', type: 'func'}, {label: 'π', latex: '\\pi', type: 'const'}, {label: 'e', latex: 'e', type: 'const'},
    {label: '7', latex: '7', type: 'num'}, {label: '8', latex: '8', type: 'num'}, {label: '9', latex: '9', type: 'num'}, {label: '/', latex: '/', type: 'op'}, {label: '√(', latex: '\\sqrt{', type: 'op'},
    {label: '4', latex: '4', type: 'num'}, {label: '5', latex: '5', type: 'num'}, {label: '6', latex: '6', type: 'num'}, {label: '*', latex: '\\times', type: 'op'}, {label: 'x^y', latex: '^{}', type: 'op'},
    {label: '1', latex: '1', type: 'num'}, {label: '2', latex: '2', type: 'num'}, {label: '3', latex: '3', type: 'num'}, {label: '-', latex: '-', type: 'op'}, {label: 'cbrt', latex: '\\cbrt{}', type: 'func'},
    {label: '0', latex: '0', type: 'num'}, {label: '.', latex: '.', type: 'op'}, {label: '+', latex: '+', type: 'op'}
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
            <div className="mb-4 space-y-2 rounded-md border bg-muted p-4">
              <div className="flex h-14 items-center justify-end text-3xl" aria-label="Calculator display">
                <BlockMath math={expression || '0'} />
              </div>
              {result && 
                <div className="flex h-10 items-center justify-end text-2xl text-muted-foreground" aria-label="Calculator result">
                  <InlineMath math={`=${result}`} />
                </div>
              }
            </div>

            <div className="grid grid-cols-5 gap-2">
              {buttons.map(({label, latex, type}) => (
                <Button key={label} variant="outline" size="lg" className="text-base" onClick={() => type === 'func' ? handleFunctionClick(latex) : handleButtonClick(latex)}>
                  <InlineMath math={latex.replace(/{}/g, '').replace(/\(/g, '')} />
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
