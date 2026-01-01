'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function LoanCalculatorPage() {
  const [loanAmount, setLoanAmount] = useState('100000');
  const [interestRate, setInterestRate] = useState('5');
  const [loanTerm, setLoanTerm] = useState('30');
  const [monthlyPayment, setMonthlyPayment] = useState<number | null>(null);
  const [totalPayment, setTotalPayment] = useState<number | null>(null);
  const [totalInterest, setTotalInterest] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const calculateLoan = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate);
    const years = parseFloat(loanTerm);

    if (isNaN(principal) || isNaN(rate) || isNaN(years) || principal <= 0 || rate <= 0 || years <= 0) {
      setError('Please enter valid positive numbers for all fields.');
      setMonthlyPayment(null);
      return;
    }
    setError(null);

    const monthlyRate = rate / 100 / 12;
    const numberOfPayments = years * 12;
    
    if (monthlyRate === 0) { // Simple interest case
        const monthly = principal / numberOfPayments;
        setMonthlyPayment(monthly);
        setTotalPayment(principal);
        setTotalInterest(0);
        return;
    }

    const monthly =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments)) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
    
    const total = monthly * numberOfPayments;
    const interest = total - principal;

    setMonthlyPayment(monthly);
    setTotalPayment(total);
    setTotalInterest(interest);
  };

  const formatCurrency = (value: number | null) => {
    if (value === null) return 'N/A';
    return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-2xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Loan Calculator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Estimate your monthly loan payments.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Loan Details</CardTitle>
            <CardDescription>Enter your loan information to see payment details.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                    <Label htmlFor="loan-amount">Loan Amount ($)</Label>
                    <Input id="loan-amount" type="number" placeholder="e.g., 100000" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="interest-rate">Annual Interest Rate (%)</Label>
                    <Input id="interest-rate" type="number" placeholder="e.g., 5" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="loan-term">Loan Term (Years)</Label>
                <Input id="loan-term" type="number" placeholder="e.g., 30" value={loanTerm} onChange={(e) => setLoanTerm(e.target.value)} />
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <Button onClick={calculateLoan} className="w-full">Calculate</Button>

            {monthlyPayment !== null && (
              <Card className="bg-muted">
                <CardHeader className="pb-4">
                  <CardTitle className="text-center">Results</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="rounded-lg border bg-background p-4 text-center">
                    <p className="text-sm font-medium text-muted-foreground">Monthly Payment</p>
                    <p className="text-3xl font-bold">{formatCurrency(monthlyPayment)}</p>
                  </div>
                  <div className="grid grid-cols-1 gap-4 text-center sm:grid-cols-2">
                    <div className="rounded-lg border bg-background p-3">
                      <p className="text-xs font-medium text-muted-foreground">Total Payment</p>
                      <p className="text-xl font-semibold">{formatCurrency(totalPayment)}</p>
                    </div>
                    <div className="rounded-lg border bg-background p-3">
                      <p className="text-xs font-medium text-muted-foreground">Total Interest</p>
                      <p className="text-xl font-semibold">{formatCurrency(totalInterest)}</p>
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