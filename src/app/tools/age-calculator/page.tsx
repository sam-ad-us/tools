'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { differenceInYears, differenceInMonths, differenceInDays, format, parseISO } from 'date-fns';

interface AgeResult {
  years: number;
  months: number;
  days: number;
}

export default function AgeCalculatorPage() {
  const today = format(new Date(), 'yyyy-MM-dd');
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState<AgeResult | null>(null);

  const calculateAge = () => {
    if (!birthDate) {
      setAge(null);
      return;
    }
    const dob = parseISO(birthDate);
    const now = new Date();
    
    if (dob > now) {
      setAge(null);
      alert("Date of birth cannot be in the future.");
      return;
    }

    const years = differenceInYears(now, dob);
    const months = differenceInMonths(now, dob) % 12;
    // This is a simplification. For accurate days, it's more complex.
    const tempDate = new Date(now);
    tempDate.setFullYear(now.getFullYear() - years);
    tempDate.setMonth(now.getMonth() - months);
    const days = differenceInDays(now, tempDate);

    let finalDays = differenceInDays(now, dob);
    let finalMonths = differenceInMonths(now, dob);
    let finalYears = differenceInYears(now, dob);

    finalDays = finalDays - (finalYears * 365 + Math.floor(finalYears / 4)) - Math.floor(finalMonths % 12 * 30.44) ;
    finalMonths = finalMonths % 12;

    const birthDatePlusYears = new Date(dob);
    birthDatePlusYears.setFullYear(dob.getFullYear() + finalYears);
    const birthDatePlusMonths = new Date(birthDatePlusYears);
    birthDatePlusMonths.setMonth(birthDatePlusYears.getMonth() + finalMonths);
    finalDays = differenceInDays(now, birthDatePlusMonths);

    setAge({ years: finalYears, months: finalMonths, days: finalDays });
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Age Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Find out your precise age based on your date of birth.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Calculate Your Age</CardTitle>
            <CardDescription>Enter your date of birth to begin.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="birth-date">Date of Birth</Label>
              <Input
                id="birth-date"
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                max={today}
              />
            </div>
            
            <Button onClick={calculateAge} className="w-full">Calculate Age</Button>

            {age !== null && (
              <Card className="bg-muted">
                <CardHeader>
                    <CardTitle className="text-center text-lg">Your Age Is</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-4xl font-bold">{age.years}</p>
                      <p className="text-sm text-muted-foreground">Years</p>
                    </div>
                    <div>
                      <p className="text-4xl font-bold">{age.months}</p>
                      <p className="text-sm text-muted-foreground">Months</p>
                    </div>
                    <div>
                      <p className="text-4xl font-bold">{age.days}</p>
                      <p className="text-sm text-muted-foreground">Days</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
