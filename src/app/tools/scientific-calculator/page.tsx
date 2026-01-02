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
            .replace(/√\(([^)]*)\)/g, 'Math.sqrt($1)')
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
            .replace(/\\cbrt\(([^)]*)\)/g, 'Math.cbrt($1)');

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

  const functionButtons = [
    {label: 'sin', latex: 'sin('}, {label: 'cos', latex: 'cos('}, {label: 'tan', latex: 'tan('}, {label: 'log', latex: 'log('}, {label: 'ln', latex: 'ln('},
    {label: 'sin⁻¹', latex: 'arcsin('}, {label: 'cos⁻¹', latex: 'arccos('}, {label: 'tan⁻¹', latex: 'arctan('}, {label: '(', latex: '('}, {label: ')', latex: ')'},
    {label: 'sinh', latex: 'sinh('}, {label: 'cosh', latex: 'cosh('}, {label: 'tanh', latex: 'tanh('}, {label: 'π', latex: 'π'}, {label: 'e', latex: 'e'},
    {label: 'xʸ', latex: '^'}, {label: '√', latex: '√('}, {label: '∛', latex: '\\cbrt('}, {label: 'x!', latex: '!'}, {label: '%', latex: '%'}
  ];

  const numberButtons = ['7', '8', '9', '4', '5', '6', '1', '2', '3', '0', '.'];
  const operatorButtons = [
    {label: '÷', value: '/'}, {label: '×', value: '*'}, {label: '−', value: '-'}, {label: '+', value: '+'}
  ];


  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Scientific Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Perform a wide range of scientific and mathematical calculations.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Calculator</CardTitle>
            <CardDescription>Enter your expression using the buttons below. Angles are in degrees.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 space-y-2 rounded-md border bg-muted p-4 text-right">
              <div className="h-14 min-h-[3.5rem] text-3xl flex items-center justify-end overflow-x-auto">
                <BlockMath math={expression || '0'} />
              </div>
              {result && 
                <div className="h-10 min-h-[2.5rem] text-2xl text-muted-foreground flex items-center justify-end" aria-label="Calculator result">
                  <InlineMath math={`=${result}`} />
                </div>
              }
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="grid grid-cols-5 gap-2">
                    {functionButtons.map(({label, latex}) => (
                        <Button key={label} variant="outline" className="text-base" onClick={() => handleFunctionClick(latex)}>
                            <InlineMath math={label.replace('⁻¹', '^{-1}')} />
                        </Button>
                    ))}
                </div>

                <div className="grid grid-cols-4 gap-2">
                    <div className="col-span-3 grid grid-cols-3 gap-2">
                         {numberButtons.map((label) => (
                            <Button key={label} variant="secondary" className="text-xl" onClick={() => handleButtonClick(label)}>
                                {label}
                            </Button>
                        ))}
                        <Button variant="destructive" className="text-lg" onClick={handleClear}>C</Button>
                        <Button onClick={handleBackspace} variant="secondary"><Eraser/></Button>
                    </div>

                    <div className="col-span-1 grid grid-cols-1 gap-2">
                         {operatorButtons.map(({label, value}) => (
                            <Button key={label} variant="outline" className="text-xl" onClick={() => handleButtonClick(value)}>
                                {label}
                            </Button>
                        ))}
                    </div>
                     <Button className="col-span-4 text-xl" onClick={handleCalculate}>=</Button>
                </div>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
