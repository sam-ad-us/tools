'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Clipboard, ClipboardCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';

export default function UrlEncoderDecoderPage() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const handleEncode = () => {
    try {
      const encoded = encodeURIComponent(inputText);
      setOutputText(encoded);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Encoding Error',
        description: 'Failed to encode the input text.',
      });
    }
  };

  const handleDecode = () => {
    try {
      const decoded = decodeURIComponent(inputText);
      setOutputText(decoded);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Decoding Error',
        description: 'The input string is not a valid encoded URI component.',
      });
    }
  };

  const copyToClipboard = () => {
    if (!outputText) {
        toast({ variant: 'destructive', title: 'Nothing to Copy', description: 'Please process some text first.' });
        return;
    }
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    toast({ title: 'Copied!', description: 'The output has been copied to your clipboard.' });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">URL Encoder/Decoder</h1>
          <p className="mt-4 text-lg text-muted-foreground">Encode or decode strings for safe use in URLs.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>URL Tool</CardTitle>
            <CardDescription>Enter a string to encode or an encoded string to decode.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="input-text">Input</Label>
                <Textarea
                    id="input-text"
                    placeholder="Enter string here..."
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="min-h-[150px]"
                />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button onClick={handleEncode}>Encode</Button>
              <Button onClick={handleDecode}>Decode</Button>
            </div>

            <div className="relative space-y-2">
                <Label htmlFor="output-text">Output</Label>
                <Textarea
                    id="output-text"
                    placeholder="Result will appear here..."
                    value={outputText}
                    readOnly
                    className="min-h-[150px] bg-muted/50"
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
