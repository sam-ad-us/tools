'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Clipboard, ClipboardCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const loremIpsumText = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.";
const loremIpsumWords = loremIpsumText.split(' ');

export default function LoremIpsumGeneratorPage() {
  const [generatedText, setGeneratedText] = useState('');
  const [amount, setAmount] = useState(5);
  const [type, setType] = useState<'paragraphs' | 'sentences' | 'words'>('paragraphs');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const generateText = () => {
    let result = '';
    const numAmount = Number(amount);

    if (numAmount <= 0) {
      toast({ variant: 'destructive', title: 'Invalid Amount', description: 'Please enter a number greater than 0.' });
      return;
    }
    
    switch (type) {
      case 'words':
        result = loremIpsumWords.slice(0, numAmount).join(' ');
        if(numAmount > loremIpsumWords.length) {
            let remaining = numAmount - loremIpsumWords.length;
            while(remaining > 0) {
                const toAdd = Math.min(remaining, loremIpsumWords.length);
                result += ' ' + loremIpsumWords.slice(0, toAdd).join(' ');
                remaining -= toAdd;
            }
        } else {
            result = loremIpsumWords.slice(0, numAmount).join(' ');
        }
        result += '.';
        break;
      case 'sentences':
        let sentences = loremIpsumText.match( /[^.!?]+[.!?]+/g ) ?? [];
        if(numAmount > sentences.length) {
            let remaining = numAmount - sentences.length;
            while(remaining > 0) {
                const toAdd = Math.min(remaining, sentences.length);
                result += ' ' + sentences.slice(0, toAdd).join(' ');
                remaining -= toAdd;
            }
        } else {
            result = sentences.slice(0, numAmount).join(' ');
        }
        break;
      case 'paragraphs':
        const paragraphs = [];
        for (let i = 0; i < numAmount; i++) {
          paragraphs.push(loremIpsumText);
        }
        result = paragraphs.join('\n\n');
        break;
    }
    setGeneratedText(result);
  };
  
  const copyToClipboard = () => {
    if(!generatedText) {
        toast({ variant: 'destructive', title: 'Nothing to Copy', description: 'Please generate some text first.' });
        return;
    }
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    toast({ title: "Copied!", description: "The Lorem Ipsum text has been copied to your clipboard." });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Lorem Ipsum Generator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Create placeholder text for your projects.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Generate Text</CardTitle>
            <CardDescription>Specify the amount and type of text to generate.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="w-full sm:w-auto flex-grow">
                    <Label htmlFor="amount">Amount</Label>
                    <Input
                    id="amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(parseInt(e.target.value))}
                    min="1"
                    />
                </div>
                <div className="w-full sm:w-auto">
                    <Label className="mb-2 block">Type</Label>
                    <RadioGroup defaultValue="paragraphs" onValueChange={(v) => setType(v as any)} className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="paragraphs" id="paragraphs" />
                            <Label htmlFor="paragraphs">Paragraphs</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="sentences" id="sentences" />
                            <Label htmlFor="sentences">Sentences</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <RadioGroupItem value="words" id="words" />
                            <Label htmlFor="words">Words</Label>
                        </div>
                    </RadioGroup>
                </div>
            </div>
            
            <Button onClick={generateText} className="w-full">Generate Text</Button>
            
            <div className="relative">
              <Textarea
                placeholder="Generated text will appear here..."
                value={generatedText}
                readOnly
                className="min-h-[200px] bg-muted/50"
              />
               {generatedText && (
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
