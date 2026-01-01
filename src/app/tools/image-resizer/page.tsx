'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, Download, RefreshCw, ImageIcon, Crop, FileText } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Switch } from '@/components/ui/switch';

export default function ImageResizerPage() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [resizedPreview, setResizedPreview] = useState<string | null>(null);
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const [originalDimensions, setOriginalDimensions] = useState({ w: 0, h: 0 });
  const [keepAspectRatio, setKeepAspectRatio] = useState(true);
  const [isResizing, setIsResizing] = useState(false);
  const [outputFilename, setOutputFilename] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const getFilenameWithoutExtension = (filename: string) => {
    return filename.substring(0, filename.lastIndexOf('.')) || filename;
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        toast({ variant: 'destructive', title: 'Invalid File', description: 'Please upload a valid image file.' });
        return;
      }
      setOriginalFile(file);
      setResizedPreview(null);
      setOutputFilename(getFilenameWithoutExtension(file.name));
      const reader = new FileReader();
      reader.onloadend = (e) => {
        const url = e.target?.result as string;
        setOriginalPreview(url);
        const img = document.createElement('img');
        img.onload = () => {
          setOriginalDimensions({ w: img.width, h: img.height });
          setWidth(img.width);
          setHeight(img.height);
        };
        img.src = url;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWidthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newWidth = parseInt(e.target.value) || 0;
    setWidth(newWidth);
    if (keepAspectRatio && originalDimensions.w > 0) {
      const ratio = originalDimensions.h / originalDimensions.w;
      setHeight(Math.round(newWidth * ratio));
    }
  };

  const handleHeightChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newHeight = parseInt(e.target.value) || 0;
    setHeight(newHeight);
    if (keepAspectRatio && originalDimensions.h > 0) {
      const ratio = originalDimensions.w / originalDimensions.h;
      setWidth(Math.round(newHeight * ratio));
    }
  };

  const handleResize = () => {
    if (!originalFile || !originalPreview || width <= 0 || height <= 0) {
      toast({ variant: 'destructive', title: 'Invalid Input', description: 'Please upload an image and set valid dimensions.' });
      return;
    }

    setIsResizing(true);
    setResizedPreview(null);

    const img = document.createElement('img');
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL(originalFile.type);
        setResizedPreview(dataUrl);
      } else {
        toast({ variant: 'destructive', title: 'Error', description: 'Could not get canvas context.' });
      }
      setIsResizing(false);
    };
    img.src = originalPreview;
  };
  
  const handleDownload = () => {
    if (!resizedPreview || !originalFile) return;
    const link = document.createElement('a');
    link.href = resizedPreview;
    const finalFilename = outputFilename || getFilenameWithoutExtension(originalFile.name);
    const ext = originalFile.name.substring(originalFile.name.lastIndexOf('.') + 1);
    link.download = `${finalFilename}-resized-${width}x${height}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Image Resizer</h1>
          <p className="mt-4 text-lg text-muted-foreground">Change the dimensions of your images quickly and easily.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Upload and Resize</CardTitle>
            <CardDescription>Select an image and specify the new dimensions.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="image-upload">Upload Image</Label>
              <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} />
            </div>

            {originalPreview && (
              <div className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                   <div>
                      <h3 className="mb-2 text-center font-semibold">Original ({originalDimensions.w}x{originalDimensions.h})</h3>
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                          <Image src={originalPreview} alt="Original" layout="fill" objectFit="contain" />
                      </div>
                   </div>
                   <div>
                      <h3 className="mb-2 text-center font-semibold">Resized</h3>
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted/30 flex items-center justify-center">
                        {isResizing ? (
                           <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
                        ) : resizedPreview ? (
                           <Image src={resizedPreview} alt="Resized" layout="fill" objectFit="contain" />
                        ) : (
                           <ImageIcon className="h-12 w-12 text-muted-foreground/50" />
                        )}
                      </div>
                   </div>
                 </div>

                <div className="space-y-4 rounded-lg border p-4">
                  <div className="flex items-center space-x-2">
                    <Switch id="aspect-ratio-lock" checked={keepAspectRatio} onCheckedChange={setKeepAspectRatio} />
                    <Label htmlFor="aspect-ratio-lock" className="flex items-center gap-2 cursor-pointer">
                      <Crop />
                      Lock Aspect Ratio
                    </Label>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="width">Width (px)</Label>
                      <Input id="width" type="number" value={width} onChange={handleWidthChange} min="1" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="height">Height (px)</Label>
                      <Input id="height" type="number" value={height} onChange={handleHeightChange} min="1" />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="output-filename">Output Filename</Label>
                  <div className="relative">
                    <FileText className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                        id="output-filename"
                        value={outputFilename}
                        onChange={(e) => setOutputFilename(e.target.value)}
                        className="pl-9"
                        placeholder="Enter desired filename"
                    />
                  </div>
                </div>

                <div className="text-center">
                  <Button onClick={handleResize} disabled={isResizing} className="w-full sm:w-auto">
                      <RefreshCw className="mr-2" />
                      {isResizing ? 'Resizing...' : 'Resize Image'}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
          <CardFooter className="justify-end">
             <Button onClick={handleDownload} disabled={!resizedPreview || isResizing}>
                <Download className="mr-2" />
                Download Resized Image
             </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
