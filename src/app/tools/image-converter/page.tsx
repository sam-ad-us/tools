'use client';

import { useState, useRef, ChangeEvent, DragEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Download, RefreshCw, ImageIcon, FileText, X } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type ClientSupportedFormat = 'png' | 'jpeg' | 'webp';

type ConversionResult = {
  url: string; // Can be a data: URL or a remote https:// URL
  filename: string;
  size: number | null; // Size in bytes
};

// --- Conversion Logic (Browser-based) ---

/**
 * Converts an image file to a specified format using the browser's Canvas API.
 * @param file The original image file.
 * @param format The target format (png, jpeg, or webp).
 * @returns A promise that resolves to a data URL of the converted image.
 */
function convertImageInBrowser(file: File, format: ClientSupportedFormat): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const img = document.createElement('img');
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');

        if (!ctx) {
          return reject(new Error('Could not get canvas context.'));
        }

        // For formats that don't support transparency (like JPEG), fill background with white
        if (format === 'jpeg') {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
        }
        ctx.drawImage(img, 0, 0);

        try {
          const dataUrl = canvas.toDataURL(`image/${format}`);
          resolve(dataUrl);
        } catch (e) {
          reject(new Error('Image conversion failed. The format might not be supported by your browser.'));
        }
      };
      img.onerror = () => reject(new Error('Failed to load image for conversion.'));
      img.src = event.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read the input file.'));
    reader.readAsDataURL(file);
  });
}

// --- Main Page Component ---

export default function ImageConverterPage() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [convertedResult, setConvertedResult] = useState<ConversionResult | null>(null);

  const [outputFilename, setOutputFilename] = useState('');
  const [format, setFormat] = useState<ClientSupportedFormat>('png');
  
  const [isConverting, setIsConverting] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const getFilenameWithNewExt = (originalName: string, newExt: string) => {
    const baseName = originalName.substring(0, originalName.lastIndexOf('.')) || originalName;
    return `${baseName}.${newExt}`;
  };

  const handleFileSelect = (file: File | null) => {
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        variant: 'destructive',
        title: 'Invalid File Type',
        description: 'Please upload a supported image file.',
      });
      return;
    }
    
    resetState();
    setOriginalFile(file);
    setOutputFilename(getFilenameWithNewExt(file.name, format));

    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalPreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };
  
  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    handleFileSelect(event.target.files?.[0] ?? null);
  };

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };
  
  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      handleFileSelect(event.dataTransfer.files[0]);
      event.dataTransfer.clearData();
    }
  };

  const handleConvert = async () => {
    if (!originalFile) {
      toast({ variant: 'destructive', title: 'No Image Selected' });
      return;
    }

    setIsConverting(true);
    setConvertedResult(null);

    try {
      const dataUrl = await convertImageInBrowser(originalFile, format);
      
      // In a browser-only context, we can get the size of the Base64 string,
      // which is a rough approximation. A more accurate size would require a Blob.
      const sizeInBytes = Math.ceil(dataUrl.length * 0.75);

      setConvertedResult({
        url: dataUrl,
        filename: getFilenameWithNewExt(originalFile.name, format),
        size: sizeInBytes,
      });
      toast({ title: 'Conversion Successful', description: 'Your image is ready for download.' });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Conversion Failed',
        description: error.message || 'An unknown error occurred.',
      });
    } finally {
      setIsConverting(false);
    }
  };
  
  const handleDownload = () => {
    if (!convertedResult) return;
    
    const link = document.createElement('a');
    link.href = convertedResult.url;
    link.download = outputFilename || convertedResult.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const resetState = () => {
    setOriginalFile(null);
    setOriginalPreview(null);
    setConvertedResult(null);
    setOutputFilename('');
    setIsConverting(false);
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleFormatChange = (newFormat: ClientSupportedFormat) => {
    setFormat(newFormat);
    if (originalFile) {
      setOutputFilename(getFilenameWithNewExt(originalFile.name, newFormat));
    }
  };

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Image Converter</h1>
          <p className="mt-4 text-lg text-muted-foreground">Convert images to PNG, JPEG, and WEBP formats right in your browser.</p>
        </div>

        {!originalPreview ? (
          <Card 
            className={cn("mt-12 transition-colors", isDragging && "border-primary ring-2 ring-primary")}
            onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} onDragOver={handleDragOver} onDrop={handleDrop}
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
                    <p className="text-sm text-muted-foreground">Supports most image formats for input.</p>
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
                      <div className="relative aspect-square w-full overflow-hidden rounded-lg border">
                          <Image src={originalPreview} alt="Original image preview" layout="fill" objectFit="contain" />
                      </div>
                   </div>
                   <div>
                      <h3 className="mb-2 text-center font-semibold text-sm">Converted</h3>
                      <div className="relative aspect-square w-full overflow-hidden rounded-lg border bg-muted/30 flex items-center justify-center">
                        {isConverting ? (
                           <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
                        ) : convertedResult ? (
                           <Image src={convertedResult.url} alt="Converted image preview" layout="fill" objectFit="contain" />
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
                            <Select value={format} onValueChange={(value) => handleFormatChange(value as ClientSupportedFormat)}>
                                <SelectTrigger id="format-select" className="w-full">
                                    <SelectValue placeholder="Select format" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="png">PNG</SelectItem>
                                    <SelectItem value="jpeg">JPEG</SelectItem>
                                    <SelectItem value="webp">WEBP</SelectItem>
                                </SelectContent>
                            </Select>
                            <p className='text-xs text-muted-foreground pt-1'>Note: More formats (GIF, AVIF, etc.) require server-side processing and are not available in this browser-based tool.</p>
                        </div>
                        <Button onClick={handleConvert} disabled={isConverting} className="w-full">
                            <RefreshCw className="mr-2 h-4 w-4" />
                            {isConverting ? 'Converting...' : 'Convert Image'}
                        </Button>
                    </CardContent>
                    <CardFooter className="flex flex-col gap-4">
                        <Button onClick={handleDownload} disabled={!convertedResult || isConverting} className="w-full">
                            <Download className="mr-2 h-4 w-4" />
                            Download Converted Image
                         </Button>
                         <Button variant="outline" onClick={resetState} className="w-full">
                            <X className="mr-2 h-4 w-4" />
                            Convert Another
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
