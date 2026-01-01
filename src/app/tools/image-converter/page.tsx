'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Download, RefreshCw, ImageIcon, FileText } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type Format = 'png' | 'jpeg' | 'webp';

export default function ImageConverterPage() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [convertedPreview, setConvertedPreview] = useState<string | null>(null);
  const [outputFilename, setOutputFilename] = useState('');
  const [format, setFormat] = useState<Format>('png');
  const [isConverting, setIsConverting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const getFilenameWithoutExtension = (filename: string) => {
    return filename.substring(0, filename.lastIndexOf('.')) || filename;
  }

  const handleFileSelect = (file: File | null) => {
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
      setOutputFilename(getFilenameWithoutExtension(file.name));
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(event.target.files?.[0] ?? null);
  };

  const handleDragEnter = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    // You can add visual cues for drag over here if needed
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      handleFileSelect(event.dataTransfer.files[0]);
      event.dataTransfer.clearData();
    }
  };

  const handleConvert = () => {
    if (!originalFile || !originalPreview) {
      toast({
        variant: 'destructive',
        title: 'No Image Selected',
        description: 'Please upload an image to convert.',
      });
      return;
    }

    setIsConverting(true);
    setConvertedPreview(null);

    const img = document.createElement('img');
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        // For formats that don't support transparency (like JPEG), fill background with white
        if (format === 'jpeg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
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
    img.src = originalPreview;
  };
  
  const handleDownload = () => {
    if (!convertedPreview) return;
    const link = document.createElement('a');
    link.href = convertedPreview;
    const finalFilename = outputFilename || getFilenameWithoutExtension(originalFile?.name || 'converted');
    link.download = `${finalFilename}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetState = () => {
    setOriginalFile(null);
    setOriginalPreview(null);
    setConvertedPreview(null);
    setOutputFilename('');
    setIsConverting(false);
    if(fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  }

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Image Converter</h1>
          <p className="mt-4 text-lg text-muted-foreground">Convert images to different formats like PNG, JPEG, and WEBP.</p>
        </div>

        {!originalPreview ? (
          <Card 
            className={cn(
                "mt-12 transition-colors",
                isDragging && "border-primary ring-2 ring-primary"
            )}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
          >
            <CardHeader>
                <CardTitle>Upload an Image</CardTitle>
                <CardDescription>Drag and drop your image here, or click to select a file.</CardDescription>
            </CardHeader>
            <CardContent>
                <div 
                    className="flex flex-col items-center justify-center space-y-4 rounded-lg border-2 border-dashed border-muted-foreground/30 p-12 text-center cursor-pointer hover:border-primary transition-colors"
                    onClick={() => fileInputRef.current?.click()}
                >
                    <Upload className="h-12 w-12 text-muted-foreground" />
                    <p className="font-medium text-muted-foreground">
                        Drop image here, or <span className="text-primary">click to browse</span>
                    </p>
                    <p className="text-sm text-muted-foreground">Supports PNG, JPG, GIF, and more for input.</p>
                </div>
                <Input id="image-upload" type="file" accept="image/*" onChange={handleFileChange} ref={fileInputRef} className="hidden" />
            </CardContent>
          </Card>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Image Preview</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                      <h3 className="mb-2 text-center font-semibold text-sm">Original</h3>
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                          <Image src={originalPreview} alt="Original image preview" layout="fill" objectFit="contain" />
                      </div>
                   </div>
                   <div>
                      <h3 className="mb-2 text-center font-semibold text-sm">Converted</h3>
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted/30 flex items-center justify-center">
                        {isConverting ? (
                           <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
                        ) : convertedPreview ? (
                           <Image src={convertedPreview} alt="Converted image preview" layout="fill" objectFit="contain" />
                        ) : (
                           <div className="text-center text-muted-foreground">
                             <ImageIcon className="h-12 w-12 mx-auto" />
                             <p className="text-sm mt-2">Awaiting conversion</p>
                           </div>
                        )}
                      </div>
                   </div>
                </CardContent>
              </Card>
            </div>
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Conversion Settings</CardTitle>
                        <CardDescription>Adjust the output settings for your image.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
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

                        <div className="space-y-2">
                            <Label htmlFor="format-select">Output Format</Label>
                            <Select value={format} onValueChange={(value) => setFormat(value as Format)}>
                                <SelectTrigger id="format-select" className="w-full">
                                    <SelectValue placeholder="Select format" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="png">PNG</SelectItem>
                                    <SelectItem value="jpeg">JPEG</SelectItem>
                                    <SelectItem value="webp">WEBP</SelectItem>
                                </SelectContent>
                            </Select>
                            <p className='text-xs text-muted-foreground pt-1'>Note: More formats like GIF, SVG, AVIF, etc., require server-side processing and are not available in this browser-based tool.</p>
                        </div>
                        <Button onClick={handleConvert} disabled={isConverting} className="w-full">
                            <RefreshCw className="mr-2 h-4 w-4" />
                            {isConverting ? 'Converting...' : 'Convert Image'}
                        </Button>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button onClick={handleDownload} disabled={!convertedPreview || isConverting} className="w-full">
                            <Download className="mr-2 h-4 w-4" />
                            Download Converted Image
                         </Button>
                         <Button variant="outline" onClick={resetState} className="w-full">
                            Convert Another Image
                         </Button>
                    </CardFooter>
                </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
