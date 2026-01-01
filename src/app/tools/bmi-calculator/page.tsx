'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';

export default function BmiCalculatorPage() {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric');
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [heightFt, setHeightFt] = useState('');
  const [heightIn, setHeightIn] = useState('');
  const [weightLb, setWeightLb] = useState('');
  const [bmi, setBmi] = useState<{ value: number; category: string } | null>(null);

  const calculateBmi = () => {
    let heightMeters: number;
    let weightInKg: number;

    if (unit === 'metric') {
      const h = parseFloat(heightCm);
      const w = parseFloat(weightKg);
      if (isNaN(h) || isNaN(w) || h <= 0 || w <= 0) {
        setBmi(null);
        return;
      }
      heightMeters = h / 100;
      weightInKg = w;
    } else {
      const ft = parseFloat(heightFt);
      const inches = parseFloat(heightIn);
      const lb = parseFloat(weightLb);
      if (isNaN(ft) || isNaN(inches) || isNaN(lb) || (ft <= 0 && inches <= 0) || lb <= 0) {
        setBmi(null);
        return;
      }
      const totalInches = ft * 12 + inches;
      heightMeters = totalInches * 0.0254;
      weightInKg = lb * 0.453592;
    }

    const bmiValue = weightInKg / (heightMeters * heightMeters);
    let category = '';
    if (bmiValue < 18.5) category = 'Underweight';
    else if (bmiValue < 25) category = 'Normal weight';
    else if (bmiValue < 30) category = 'Overweight';
    else category = 'Obesity';

    setBmi({ value: bmiValue, category });
  };
  
  const getCategoryColor = (category: string) => {
    switch (category) {
        case 'Underweight': return 'text-yellow-500';
        case 'Normal weight': return 'text-green-500';
        case 'Overweight': return 'text-orange-500';
        case 'Obesity': return 'text-red-500';
        default: return 'text-foreground';
    }
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">BMI Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Calculate your Body Mass Index.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>BMI Calculation</CardTitle>
            <CardDescription>Select your preferred units and enter your details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <RadioGroup defaultValue="metric" onValueChange={(v) => setUnit(v as any)} className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="metric" id="metric" />
                    <Label htmlFor="metric">Metric (kg, cm)</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="imperial" id="imperial" />
                    <Label htmlFor="imperial">Imperial (lb, ft, in)</Label>
                </div>
            </RadioGroup>

            {unit === 'metric' ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="weight-kg">Weight (kg)</Label>
                  <Input id="weight-kg" type="number" placeholder="e.g., 70" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="height-cm">Height (cm)</Label>
                  <Input id="height-cm" type="number" placeholder="e.g., 175" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                 <div className="space-y-2">
                  <Label htmlFor="weight-lb">Weight (lb)</Label>
                  <Input id="weight-lb" type="number" placeholder="e.g., 155" value={weightLb} onChange={(e) => setWeightLb(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="height-ft">Height (ft)</Label>
                        <Input id="height-ft" type="number" placeholder="e.g., 5" value={heightFt} onChange={(e) => setHeightFt(e.target.value)} />
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="height-in">Height (in)</Label>
                        <Input id="height-in" type="number" placeholder="e.g., 9" value={heightIn} onChange={(e) => setHeightIn(e.target.value)} />
                    </div>
                </div>
              </div>
            )}
            
            <Button onClick={calculateBmi} className="w-full">Calculate BMI</Button>

            {bmi && (
              <div className="rounded-lg border bg-muted p-6 text-center">
                <p className="text-sm font-medium text-muted-foreground">Your BMI</p>
                <p className="my-2 text-5xl font-bold">{bmi.value.toFixed(1)}</p>
                <p className={cn("text-lg font-semibold", getCategoryColor(bmi.category))}>{bmi.category}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}