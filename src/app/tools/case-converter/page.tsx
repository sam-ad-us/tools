'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Clipboard, ClipboardCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function CaseConverterPage() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleConversion = (type: string) => {
    let result = '';
    switch (type) {
      case 'uppercase':
        result = inputText.toUpperCase();
        break;
      case 'lowercase':
        result = inputText.toLowerCase();
        break;
      case 'sentencecase':
        result = inputText.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
        break;
      case 'titlecase':
        result = inputText.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
        break;
      default:
        result = inputText;
    }
    setOutputText(result);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    toast({ title: "Copied!", description: "The converted text has been copied to your clipboard." });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Case Converter</h1>
          <p className="mt-4 text-lg text-muted-foreground">Easily convert text between different letter cases.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Convert Your Text</CardTitle>
            <CardDescription>Enter text and choose the case you want to convert it to.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Textarea
              placeholder="Enter your text here..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="min-h-[150px]"
            />
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => handleConversion('uppercase')}>UPPERCASE</Button>
              <Button onClick={() => handleConversion('lowercase')}>lowercase</Button>
              <Button onClick={() => handleConversion('sentencecase')}>Sentence case</Button>
              <Button onClick={() => handleConversion('titlecase')}>Title Case</Button>
            </div>
            <div className="relative">
              <Textarea
                placeholder="Converted text will appear here..."
                value={outputText}
                readOnly
                className="min-h-[150px] bg-muted/50"
              />
              {outputText && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-2"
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
