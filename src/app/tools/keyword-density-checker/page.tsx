'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface DensityResult {
  keyword: string;
  count: number;
  density: string;
}

export default function KeywordDensityCheckerPage() {
  const [text, setText] = useState('');
  const [keywords, setKeywords] = useState('');
  const [results, setResults] = useState<DensityResult[]>([]);

  const totalWords = useMemo(() => {
    return text.trim().split(/\s+/).filter(Boolean).length;
  }, [text]);

  const handleAnalyze = () => {
    if (!text || !keywords) {
      setResults([]);
      return;
    }

    const keywordList = keywords.split(',').map(k => k.trim().toLowerCase()).filter(Boolean);
    const textWords = text.toLowerCase().match(/\b(\w+)\b/g) || [];
    const totalWordCount = textWords.length;

    const densityResults: DensityResult[] = keywordList.map(keyword => {
      const count = textWords.filter(word => word === keyword).length;
      const density = totalWordCount > 0 ? ((count / totalWordCount) * 100).toFixed(2) + '%' : '0.00%';
      return { keyword, count, density };
    });

    setResults(densityResults);
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Keyword Density Checker</h1>
          <p className="mt-4 text-lg text-muted-foreground">Analyze your text to find the density of specific keywords.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Analysis Tool</CardTitle>
            <CardDescription>Paste your text and enter the keywords to analyze.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="text-input">Text to Analyze</Label>
              <Textarea
                id="text-input"
                placeholder="Paste your article, blog post, or any text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-[250px]"
              />
               <p className="text-sm text-muted-foreground">Total Words: {totalWords}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="keywords-input">Keywords (comma-separated)</Label>
              <Input
                id="keywords-input"
                placeholder="e.g., seo, marketing, digital"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
              />
            </div>
            <Button onClick={handleAnalyze} className="w-full">Analyze Keyword Density</Button>

            {results.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Analysis Results</h3>
                <Card>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Keyword</TableHead>
                        <TableHead className="text-right">Count</TableHead>
                        <TableHead className="text-right">Density</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {results.map((result) => (
                        <TableRow key={result.keyword}>
                            <TableCell className="font-medium">{result.keyword}</TableCell>
                            <TableCell className="text-right">{result.count}</TableCell>
                            <TableCell className="text-right">{result.density}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                </Card>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
