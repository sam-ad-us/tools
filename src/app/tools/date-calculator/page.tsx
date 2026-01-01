'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { differenceInDays, differenceInWeeks, differenceInMonths, differenceInYears, format } from 'date-fns';

export default function DateCalculatorPage() {
  const today = format(new Date(), 'yyyy-MM-dd');
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [result, setResult] = useState<string | null>(null);

  const calculateDifference = () => {
    try {
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        setResult('Please enter valid dates.');
        return;
      }

      const days = differenceInDays(end, start);
      const weeks = differenceInWeeks(end, start);
      const months = differenceInMonths(end, start);
      const years = differenceInYears(end, start);

      setResult(`
        ${years} years, 
        ${months % 12} months, 
        ${weeks % 52} weeks, 
        ${days} days
      `);
    } catch (e) {
      setResult('An error occurred during calculation.');
    }
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Date Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Calculate the duration between two dates.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Date Difference</CardTitle>
            <CardDescription>Select a start and end date to find the duration.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="start-date">Start Date</Label>
                <Input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end-date">End Date</Label>
                <Input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
              </div>
            </div>

            <Button onClick={calculateDifference} className="w-full">Calculate Duration</Button>

            {result && (
              <Card className="bg-muted">
                <CardHeader>
                  <CardTitle className="text-lg">Result</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-center md:grid-cols-4">
                     <div>
                        <p className="text-2xl font-bold">{differenceInYears(new Date(endDate), new Date(startDate))}</p>
                        <p className="text-sm text-muted-foreground">Years</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{differenceInMonths(new Date(endDate), new Date(startDate))}</p>
                        <p className="text-sm text-muted-foreground">Months</p>
                      </div>
                      <div>
                        <p className="text-2xl font-bold">{differenceInWeeks(new Date(endDate), new Date(startDate))}</p>
                        <p className="text-sm text-muted-foreground">Weeks</p>
                      </div>
                       <div>
                        <p className="text-2xl font-bold">{differenceInDays(new Date(endDate), new Date(startDate))}</p>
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