'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Clipboard, ClipboardCheck, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Label } from '@/components/ui/label';

export default function JsonFormatterPage() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(inputText);
      const formatted = JSON.stringify(parsed, null, 2);
      setOutputText(formatted);
      setError(null);
    } catch (e: any) {
      setError(`Invalid JSON: ${e.message}`);
      setOutputText('');
    }
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(inputText);
      const minified = JSON.stringify(parsed);
      setOutputText(minified);
      setError(null);
    } catch (e: any) {
      setError(`Invalid JSON: ${e.message}`);
      setOutputText('');
    }
  };

  const copyToClipboard = () => {
    if (!outputText) {
        toast({ variant: 'destructive', title: 'Nothing to Copy', description: 'Please format some JSON first.' });
        return;
    }
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    toast({ title: 'Copied!', description: 'The formatted JSON has been copied to your clipboard.' });
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value);
    if(error) setError(null);
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">JSON Formatter</h1>
          <p className="mt-4 text-lg text-muted-foreground">Format, validate, and minify your JSON data with ease.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>JSON Editor</CardTitle>
            <CardDescription>Paste your JSON code below to get started.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="json-input">Your JSON</Label>
                <Textarea
                id="json-input"
                placeholder='{ "key": "value" }'
                value={inputText}
                onChange={handleInputChange}
                className="min-h-[200px] font-mono"
                />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button onClick={handleFormat}>Format JSON</Button>
              <Button onClick={handleMinify} variant="secondary">Minify JSON</Button>
            </div>

            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="relative space-y-2">
                <Label htmlFor="json-output">Formatted Output</Label>
                <Textarea
                    id="json-output"
                    placeholder="Formatted JSON will appear here..."
                    value={outputText}
                    readOnly
                    className="min-h-[250px] bg-muted/50 font-mono"
                />
                {outputText && (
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
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
