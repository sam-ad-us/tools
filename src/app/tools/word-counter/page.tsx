'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

type Stats = {
  words: number;
  characters: number;
  sentences: number;
  paragraphs: number;
};

export default function WordCounterPage() {
  const [text, setText] = useState('');

  const stats: Stats = useMemo(() => {
    if (!text) {
      return { words: 0, characters: 0, sentences: 0, paragraphs: 0 };
    }

    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const characters = text.length;
    const sentences = text.split(/[.!?]+/).filter(Boolean).length;
    const paragraphs = text.split(/\n+/).filter(p => p.trim().length > 0).length;

    return { words, characters, sentences, paragraphs };
  }, [text]);

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Word Counter</h1>
          <p className="mt-4 text-lg text-muted-foreground">Instantly count words, characters, sentences, and paragraphs.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Your Text</CardTitle>
            <CardDescription>Paste your text below to see the statistics.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid w-full gap-4">
              <Label htmlFor="text-input" className="sr-only">
                Text Input
              </Label>
              <Textarea
                id="text-input"
                placeholder="Start typing or paste your text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-[250px] text-base"
              />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="rounded-lg border bg-card p-4 shadow-sm">
                <p className="text-sm font-medium text-muted-foreground">Words</p>
                <p className="text-3xl font-bold">{stats.words}</p>
              </div>
              <div className="rounded-lg border bg-card p-4 shadow-sm">
                <p className="text-sm font-medium text-muted-foreground">Characters</p>
                <p className="text-3xl font-bold">{stats.characters}</p>
              </div>
              <div className="rounded-lg border bg-card p-4 shadow-sm">
                <p className="text-sm font-medium text-muted-foreground">Sentences</p>
                <p className="text-3xl font-bold">{stats.sentences}</p>
              </div>
              <div className="rounded-lg border bg-card p-4 shadow-sm">
                <p className="text-sm font-medium text-muted-foreground">Paragraphs</p>
                <p className="text-3xl font-bold">{stats.paragraphs}</p>
              </div>
            </div>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}
