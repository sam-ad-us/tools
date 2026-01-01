'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Clipboard, ClipboardCheck } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function MetaTagGeneratorPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [keywords, setKeywords] = useState('');
  const [author, setAuthor] = useState('');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const generatedTags = useMemo(() => {
    const tags = [];
    if (title) tags.push(`<title>${title}</title>`);
    if (description) tags.push(`<meta name="description" content="${description}">`);
    if (keywords) tags.push(`<meta name="keywords" content="${keywords}">`);
    if (author) tags.push(`<meta name="author" content="${author}">`);
    tags.push('<meta name="viewport" content="width=device-width, initial-scale=1.0">');
    
    return tags.join('\n');
  }, [title, description, keywords, author]);

  const copyToClipboard = () => {
    if (!generatedTags) return;
    navigator.clipboard.writeText(generatedTags);
    setCopied(true);
    toast({ title: "Copied!", description: "The meta tags have been copied to your clipboard." });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Meta Tag Generator</h1>
          <p className="mt-4 text-lg text-muted-foreground">Create SEO-friendly meta tags for your website.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            <Card>
            <CardHeader>
                <CardTitle>Enter Page Details</CardTitle>
                <CardDescription>Fill in the details to generate your meta tags.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Your Page Title" value={title} onChange={(e) => setTitle(e.target.value)} />
                </div>
                <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="A brief description of your page." value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
                <div className="space-y-2">
                <Label htmlFor="keywords">Keywords (comma-separated)</Label>
                <Input id="keywords" placeholder="e.g., tool, generator, seo" value={keywords} onChange={(e) => setKeywords(e.target.value)} />
                </div>
                <div className="space-y-2">
                <Label htmlFor="author">Author</Label>
                <Input id="author" placeholder="John Doe" value={author} onChange={(e) => setAuthor(e.target.value)} />
                </div>
            </CardContent>
            </Card>

            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle>Generated Meta Tags</CardTitle>
                    <CardDescription>Copy and paste these tags into the <code>{`<head>`}</code> section of your HTML.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                    <div className="relative h-full">
                        <pre className="h-full w-full rounded-md bg-muted p-4 text-sm overflow-x-auto">
                            <code>{generatedTags}</code>
                        </pre>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-2 top-2"
                            onClick={copyToClipboard}
                            disabled={!generatedTags}
                        >
                            {copied ? <ClipboardCheck className="h-5 w-5 text-green-500" /> : <Clipboard className="h-5 w-5" />}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
