'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Download, RefreshCw, ImageIcon } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';

type Format = 'png' | 'jpeg' | 'webp';

export default function ImageConverterPage() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [convertedPreview, setConvertedPreview] = useState<string | null>(null);
  const [format, setFormat] = useState<Format>('png');
  const [isConverting, setIsConverting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({
          variant: 'destructive',
          title: 'Invalid File Type',
          description: 'Please upload a valid image file.',
        });
        return;
      }
      setOriginalFile(file);
      setConvertedPreview(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleConvert = () => {
    if (!originalFile) {
      toast({
        variant: 'destructive',
        title: 'No Image Selected',
        description: 'Please upload an image to convert.',
      });
      return;
    }

    setIsConverting(true);
    setConvertedPreview(null);

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = document.createElement('img');
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          const dataUrl = canvas.toDataURL(`image/${format}`);
          setConvertedPreview(dataUrl);
        } else {
           toast({
            variant: 'destructive',
            title: 'Conversion Failed',
            description: 'Could not get canvas context.',
          });
        }
        setIsConverting(false);
      };
      img.onerror = () => {
        toast({
          variant: 'destructive',
          title: 'Image Load Error',
          description: 'Could not load the selected image.',
        });
        setIsConverting(false);
      };
      img.src = event.target?.result as string;
    };
    reader.onerror = () => {
       toast({
        variant: 'destructive' as const,
        title: 'File Read Error',
        description: 'Could not read the selected file.',
      });
      setIsConverting(false);
    };
    reader.readAsDataURL(originalFile);
  };
  
  const handleDownload = () => {
    if (!convertedPreview || !originalFile) return;
    const link = document.createElement('a');
    link.href = convertedPreview;
    const name = originalFile.name.substring(0, originalFile.name.lastIndexOf('.'));
    link.download = `${name}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Image Converter</h1>
          <p className="mt-4 text-lg text-muted-foreground">Convert images to different formats like PNG, JPG, WEBP, etc.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Upload and Convert</CardTitle>
            <CardDescription>Select an image and choose the format you want to convert it to.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="image-upload">Upload Image</Label>
              <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} />
            </div>

            {originalPreview && (
              <div className="space-y-4">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                   <div>
                      <h3 className="mb-2 text-center font-semibold">Original</h3>
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                          <Image src={originalPreview} alt="Original image preview" layout="fill" objectFit="contain" />
                      </div>
                   </div>
                   <div>
                      <h3 className="mb-2 text-center font-semibold">Converted</h3>
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted/30 flex items-center justify-center">
                        {isConverting ? (
                           <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
                        ) : convertedPreview ? (
                           <Image src={convertedPreview} alt="Converted image preview" layout="fill" objectFit="contain" />
                        ) : (
                           <ImageIcon className="h-12 w-12 text-muted-foreground/50" />
                        )}
                      </div>
                   </div>
                 </div>

                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
                    <div className="w-full sm:w-auto">
                        <Label htmlFor="format-select">Output Format</Label>
                        <Select value={format} onValueChange={(value) => setFormat(value as Format)}>
                        <SelectTrigger id="format-select" className="w-full sm:w-[180px]">
                            <SelectValue placeholder="Select format" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="png">PNG</SelectItem>
                            <SelectItem value="jpeg">JPEG</SelectItem>
                            <SelectItem value="webp">WEBP</SelectItem>
                        </SelectContent>
                        </Select>
                    </div>
                    <Button onClick={handleConvert} disabled={isConverting} className="w-full sm:w-auto self-end">
                        <RefreshCw className="mr-2" />
                        {isConverting ? 'Converting...' : 'Convert'}
                    </Button>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="justify-end">
             <Button onClick={handleDownload} disabled={!convertedPreview || isConverting}>
                <Download className="mr-2" />
                Download
             </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
