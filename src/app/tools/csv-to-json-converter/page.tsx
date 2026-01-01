'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Clipboard, ClipboardCheck, Download, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function CsvToJsonConverterPage() {
  const [csvText, setCsvText] = useState('');
  const [jsonText, setJsonText] = useState('');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.type !== 'text/csv') {
        toast({ variant: 'destructive', title: 'Invalid File', description: 'Please upload a valid CSV file.' });
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        setCsvText(e.target?.result as string);
        toast({ title: 'File Loaded', description: 'CSV data is ready for conversion.' });
      };
      reader.readAsText(file);
    }
  };

  const convertToJson = () => {
    if (!csvText.trim()) {
      toast({ variant: 'destructive', title: 'No Data', description: 'Please enter or upload CSV data.' });
      return;
    }
    try {
      const lines = csvText.trim().split(/\r?\n/);
      const header = lines[0].split(',');
      const result = lines.slice(1).map(line => {
        const obj: Record<string, string> = {};
        const currentline = line.split(',');
        header.forEach((h, i) => {
          obj[h.trim()] = currentline[i]?.trim();
        });
        return obj;
      });
      setJsonText(JSON.stringify(result, null, 2));
      toast({ title: 'Success', description: 'CSV has been converted to JSON.' });
    } catch (e) {
      toast({ variant: 'destructive', title: 'Conversion Error', description: 'Failed to convert CSV to JSON. Check your data format.' });
    }
  };

  const copyToClipboard = () => {
    if (!jsonText) return;
    navigator.clipboard.writeText(jsonText);
    setCopied(true);
    toast({ title: 'Copied!', description: 'JSON data copied to clipboard.' });
    setTimeout(() => setCopied(false), 2000);
  };
  
  const downloadJson = () => {
    if (!jsonText) return;
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'converted_data.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">CSV to JSON Converter</h1>
          <p className="mt-4 text-lg text-muted-foreground">Easily convert your CSV data into a structured JSON format.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Converter</CardTitle>
            <CardDescription>Paste your CSV data or upload a file, then click convert.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="csv-input">CSV Input</Label>
                <Textarea
                  id="csv-input"
                  placeholder="header1,header2,header3..."
                  value={csvText}
                  onChange={(e) => setCsvText(e.target.value)}
                  className="min-h-[250px] font-mono text-sm"
                />
              </div>
              <div className="relative space-y-2">
                <Label htmlFor="json-output">JSON Output</Label>
                <Textarea
                  id="json-output"
                  placeholder="[ { ... } ]"
                  value={jsonText}
                  readOnly
                  className="min-h-[250px] bg-muted/50 font-mono text-sm"
                />
                {jsonText && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-2 top-8"
                    onClick={copyToClipboard}
                  >
                    {copied ? <ClipboardCheck className="h-5 w-5 text-green-500" /> : <Clipboard className="h-5 w-5" />}
                  </Button>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
                <div className="flex items-center gap-2">
                    <Label htmlFor="csv-upload" className="flex-shrink-0 cursor-pointer">Or upload a file:</Label>
                    <Input id="csv-upload" type="file" accept=".csv" onChange={handleFileChange} className="max-w-xs"/>
                </div>
                <div className="flex gap-2">
                    <Button onClick={convertToJson} className="w-full sm:w-auto">Convert to JSON</Button>
                    <Button onClick={downloadJson} variant="secondary" disabled={!jsonText} className="w-full sm:w-auto">
                        <Download className="mr-2 h-4 w-4" />
                        Download JSON
                    </Button>
                </div>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
