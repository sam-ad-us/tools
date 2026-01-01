'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Clipboard, ClipboardCheck, Download, Upload, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function CsvToJsonConverterPage() {
  const [csvText, setCsvText] = useState('');
  const [jsonOutput, setJsonOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [fileName, setFileName] = useState('data');
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.name.endsWith('.csv')) {
        setError('Please upload a valid .csv file.');
        return;
      }
      setFileName(file.name.replace(/\.csv$/, ''));
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setCsvText(text);
        setError(null);
        convertCsvToJson(text);
      };
      reader.onerror = () => {
        setError('Failed to read the file.');
      };
      reader.readAsText(file);
    }
  };

  const convertCsvToJson = (csv: string) => {
    if (!csv.trim()) {
      setError('CSV data is empty.');
      setJsonOutput('');
      return;
    }

    try {
      const lines = csv.trim().split(/\r\n|\n/);
      const headers = lines[0].split(',').map(h => h.trim());
      const result = [];

      for (let i = 1; i < lines.length; i++) {
        if (!lines[i].trim()) continue;
        const obj: { [key: string]: string } = {};
        // This regex handles commas within quoted fields
        const currentline = lines[i].split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);

        if (currentline.length !== headers.length) {
            throw new Error(`Row ${i + 1} has a different number of columns than the header.`);
        }

        for (let j = 0; j < headers.length; j++) {
          let value = currentline[j].trim();
          // Remove quotes if present at start and end
          if (value.startsWith('"') && value.endsWith('"')) {
            value = value.substring(1, value.length - 1);
          }
          obj[headers[j]] = value;
        }
        result.push(obj);
      }

      setJsonOutput(JSON.stringify(result, null, 2));
      setError(null);
      toast({ title: 'Conversion Successful', description: 'CSV has been converted to JSON.' });
    } catch (e: any) {
      setError(`Conversion Error: ${e.message}`);
      setJsonOutput('');
    }
  };

  const copyToClipboard = () => {
    if (!jsonOutput) {
      toast({ variant: 'destructive', title: 'Nothing to Copy' });
      return;
    }
    navigator.clipboard.writeText(jsonOutput);
    setCopied(true);
    toast({ title: 'Copied!', description: 'The JSON output has been copied.' });
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleDownload = () => {
    if (!jsonOutput) {
        toast({ variant: 'destructive', title: 'Nothing to Download' });
        return;
    }
    const blob = new Blob([jsonOutput], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${fileName || 'data'}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">CSV to JSON Converter</h1>
          <p className="mt-4 text-lg text-muted-foreground">Easily convert your CSV data into JSON format.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Converter</CardTitle>
            <CardDescription>Upload a CSV file or paste its content to convert.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="csv-upload">Upload CSV File</Label>
              <div className="flex items-center gap-2">
                <Input id="csv-upload" type="file" accept=".csv" onChange={handleFileChange} className="flex-grow" />
                <Upload className="h-5 w-5 text-muted-foreground" />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="csv-input">Or Paste CSV Content</Label>
              <Textarea
                id="csv-input"
                placeholder="id,name,email..."
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                className="min-h-[150px] font-mono text-sm"
              />
            </div>
            
            <Button onClick={() => convertCsvToJson(csvText)} className="w-full">Convert to JSON</Button>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {jsonOutput && (
              <div className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="file-name">Download Filename</Label>
                    <Input 
                        id="file-name"
                        value={fileName}
                        onChange={(e) => setFileName(e.target.value)}
                        placeholder="data"
                    />
                </div>
                <div className="relative space-y-2">
                    <Label htmlFor="json-output">JSON Output</Label>
                    <Textarea
                        id="json-output"
                        value={jsonOutput}
                        readOnly
                        className="min-h-[250px] bg-muted/50 font-mono text-sm"
                    />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="absolute right-2 top-8"
                        onClick={copyToClipboard}
                    >
                        {copied ? <ClipboardCheck className="h-5 w-5 text-green-500" /> : <Clipboard className="h-5 w-5" />}
                    </Button>
                </div>
                <Button onClick={handleDownload} className="w-full"><Download className="mr-2"/>Download JSON File</Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
