'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { differenceInYears, differenceInMonths, differenceInDays, format, parseISO, differenceInWeeks } from 'date-fns';

interface AgeResult {
  years: number;
  months: number;
  days: number;
}

export default function AgeCalculatorPage() {
  const today = format(new Date(), 'yyyy-MM-dd');
  
  // State for Age Calculator
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState<AgeResult | null>(null);
  
  // State for Date Difference Calculator
  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(today);
  const [difference, setDifference] = useState<{ years: number, months: number, weeks: number, days: number } | null>(null);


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
    let months = differenceInMonths(now, dob) % 12;

    const birthDatePlusYears = new Date(dob);
    birthDatePlusYears.setFullYear(dob.getFullYear() + years);
    
    if (now < birthDatePlusYears && months !== 0) {
      months = (months + 12) % 12;
    }
    
    const birthDatePlusMonths = new Date(birthDatePlusYears);
    birthDatePlusMonths.setMonth(birthDatePlusYears.getMonth() + months);
    
    let days = differenceInDays(now, birthDatePlusMonths);
    
    if (days < 0) {
        const lastMonth = new Date(now);
        lastMonth.setMonth(now.getMonth() -1);
        days = differenceInDays(now, lastMonth);
        months--;
    }

    setAge({ years, months, days });
  };
  
  const calculateDifference = () => {
    try {
      const start = new Date(startDate);
      const end = new Date(endDate);

      if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        setDifference(null);
        alert('Please enter valid dates.');
        return;
      }

      setDifference({
        days: differenceInDays(end, start),
        weeks: differenceInWeeks(end, start),
        months: differenceInMonths(end, start),
        years: differenceInYears(end, start),
      });
    } catch (e) {
      alert('An error occurred during calculation.');
      setDifference(null);
    }
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Age & Date Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Find your precise age or calculate the duration between two dates.</p>
        </div>

        <Tabs defaultValue="age" className="mt-12 w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="age">Age Calculator</TabsTrigger>
                <TabsTrigger value="difference">Date Difference</TabsTrigger>
            </TabsList>
            <TabsContent value="age">
                <Card>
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
            </TabsContent>
            <TabsContent value="difference">
                <Card>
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

                        {difference && (
                        <Card className="bg-muted">
                            <CardHeader>
                            <CardTitle className="text-lg text-center">Result</CardTitle>
                            </CardHeader>
                            <CardContent>
                            <div className="grid grid-cols-2 gap-4 text-center md:grid-cols-4">
                                <div>
                                    <p className="text-2xl font-bold">{difference.years}</p>
                                    <p className="text-sm text-muted-foreground">Years</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">{difference.months}</p>
                                    <p className="text-sm text-muted-foreground">Total Months</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">{difference.weeks}</p>
                                    <p className="text-sm text-muted-foreground">Total Weeks</p>
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">{difference.days}</p>
                                    <p className="text-sm text-muted-foreground">Total Days</p>
                                </div>
                            </div>
                            </CardContent>
                        </Card>
                        )}
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
