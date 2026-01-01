'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Clipboard, ClipboardCheck, Upload, FileImage, Download } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';

export default function Base64EncoderDecoderPage() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [copied, setCopied] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [decodedImagePreview, setDecodedImagePreview] = useState<string | null>(null);
  const { toast } = useToast();

  const handleTextEncode = () => {
    try {
      const encoded = btoa(inputText);
      setOutputText(encoded);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Encoding Error',
        description: 'Failed to encode the input text.',
      });
    }
  };

  const handleTextDecode = () => {
    try {
      const decoded = atob(inputText);
      setOutputText(decoded);
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Decoding Error',
        description: 'The input text is not a valid Base64 string.',
      });
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({ variant: 'destructive', title: 'Invalid File', description: 'Please upload an image file.' });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setOutputText(result);
        toast({ title: 'Image Encoded', description: 'Base64 string is ready in the output area.'})
      };
      reader.onerror = () => {
        toast({ variant: 'destructive', title: 'File Error', description: 'Failed to read the image file.' });
      }
      reader.readAsDataURL(file);
    }
  };

  const handleImageDecode = () => {
    if(!inputText.startsWith('data:image/')) {
        toast({ variant: 'destructive', title: 'Invalid Format', description: 'Input must be a valid Base64 data URI for an image (e.g., data:image/png;base64,...).' });
        return;
    }
    setDecodedImagePreview(inputText);
    toast({ title: 'Image Decoded', description: 'The image is now visible in the preview area.'})
  }

  const copyToClipboard = () => {
    if (!outputText) {
        toast({ variant: 'destructive', title: 'Nothing to Copy', description: 'Please process some text or an image first.' });
        return;
    }
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    toast({ title: 'Copied!', description: 'The output has been copied to your clipboard.' });
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleDownloadDecodedImage = () => {
    if(!decodedImagePreview) return;
    const link = document.createElement('a');
    link.href = decodedImagePreview;
    
    // Extract extension from mime type
    const mimeType = decodedImagePreview.split(';')[0].split(':')[1];
    const extension = mimeType.split('/')[1] || 'png';
    link.download = `decoded-image.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Base64 Encoder/Decoder</h1>
          <p className="mt-4 text-lg text-muted-foreground">Encode and decode data and images using the Base64 scheme.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Base64 Tool</CardTitle>
            <CardDescription>Switch between text and image modes to perform Base64 operations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Tabs defaultValue="text" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="text">Text</TabsTrigger>
                    <TabsTrigger value="image">Image</TabsTrigger>
                </TabsList>
                <TabsContent value="text" className="mt-6 space-y-6">
                    <div className="space-y-2">
                        <Label htmlFor="input-text-text">Input</Label>
                        <Textarea
                        id="input-text-text"
                        placeholder="Enter text to encode, or Base64 string to decode..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        className="min-h-[150px]"
                        />
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Button onClick={handleTextEncode}>Encode Text</Button>
                        <Button onClick={handleTextDecode}>Decode Text</Button>
                    </div>
                </TabsContent>
                <TabsContent value="image" className="mt-6 space-y-6">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="image-upload">1. Encode Image to Base64</Label>
                            <div className="flex items-center gap-2">
                                <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} className="flex-grow" />
                                <Upload className="h-5 w-5 text-muted-foreground" />
                            </div>
                        </div>
                        {imagePreview && (
                            <div className="rounded-lg border p-4">
                                <p className="mb-2 text-sm font-medium">Image to Encode:</p>
                                <div className="relative mx-auto h-32 w-32">
                                    <Image src={imagePreview} alt="Uploaded preview" layout="fill" objectFit="contain" className="rounded-md" />
                                </div>
                            </div>
                        )}
                    </div>

                    <div className='h-px w-full bg-border my-8'></div>
                    
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="input-text-image">2. Decode Base64 to Image</Label>
                            <p className="text-sm text-muted-foreground">Paste a Base64 Data URI below to decode it.</p>
                            <Textarea
                                id="input-text-image"
                                placeholder="data:image/png;base64,iVBORw0KGgoAAAANS..."
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value)}
                                className="min-h-[100px] font-mono text-xs"
                            />
                        </div>
                        <Button onClick={handleImageDecode}><FileImage className="mr-2" />Decode to Image</Button>
                        {decodedImagePreview && (
                             <div className="rounded-lg border p-4">
                                <p className="mb-2 text-sm font-medium">Decoded Image:</p>
                                <div className="relative mx-auto h-48 w-48">
                                    <Image src={decodedImagePreview} alt="Decoded image preview" layout="fill" objectFit="contain" className="rounded-md" />
                                </div>
                                <Button onClick={handleDownloadDecodedImage} variant="outline" size="sm" className="mt-4 w-full"><Download className="mr-2"/>Download Image</Button>
                            </div>
                        )}
                    </div>
                </TabsContent>
            </Tabs>
            
            <div className='h-px w-full bg-border my-8'></div>

            <div className="relative space-y-2">
              <Label htmlFor="output-text">Output</Label>
              <Textarea
                id="output-text"
                placeholder="Result will appear here..."
                value={outputText}
                readOnly
                className="min-h-[150px] bg-muted/50 font-mono text-xs"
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
