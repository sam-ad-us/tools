'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Upload, Download, RefreshCw, ImageIcon, FileText, Target } from 'lucide-react';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type CompressionMode = 'quality' | 'size';

export default function ImageCompressorPage() {
  const [originalFile, setOriginalFile] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string | null>(null);
  const [compressedPreview, setCompressedPreview] = useState<string | null>(null);
  const [quality, setQuality] = useState(0.8);
  const [targetSize, setTargetSize] = useState(100); // Target size in KB
  const [compressionMode, setCompressionMode] = useState<CompressionMode>('quality');
  const [isCompressing, setIsCompressing] = useState(false);
  const [originalSize, setOriginalSize] = useState<number | null>(null);
  const [compressedSize, setCompressedSize] = useState<number | null>(null);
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
      if (file.type === 'image/webp' || file.type === 'image/svg+xml') {
        toast({ variant: 'destructive', title: 'Unsupported Format', description: 'WEBP and SVG compression is not supported.' });
        return;
      }
      setOriginalFile(file);
      setOriginalSize(file.size);
      setCompressedPreview(null);
      setCompressedSize(null);
      setOutputFilename(getFilenameWithoutExtension(file.name));
      const reader = new FileReader();
      reader.onloadend = () => setOriginalPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const compressByQuality = (img: HTMLImageElement, quality: number, mimeType: string): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return reject(new Error('Could not get canvas context.'));
      
      ctx.drawImage(img, 0, 0);
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Canvas to Blob conversion failed.'));
        },
        mimeType,
        quality
      );
    });
  }

  const compressToTargetSize = async (img: HTMLImageElement, targetKb: number, mimeType: string) => {
    const targetBytes = targetKb * 1024;
    let minQuality = 0;
    let maxQuality = 1;
    let currentQuality = 0.75;
    let bestBlob: Blob | null = null;
    
    // Max 12 iterations to find the best size
    for (let i = 0; i < 12; i++) {
        const blob = await compressByQuality(img, currentQuality, mimeType);
        
        if (!bestBlob || Math.abs(blob.size - targetBytes) < Math.abs(bestBlob.size - targetBytes)) {
          bestBlob = blob;
        }

        if (Math.abs(blob.size - targetBytes) < 1024) { // Within 1KB is great
            break;
        }

        if (blob.size > targetBytes) {
            maxQuality = currentQuality;
        } else {
            minQuality = currentQuality;
        }
        currentQuality = (minQuality + maxQuality) / 2;
    }

    if (!bestBlob) {
        throw new Error('Compression to target size failed.');
    }
    return bestBlob;
  };


  const handleCompress = async () => {
    if (!originalFile || !originalPreview) {
      toast({ variant: 'destructive', title: 'No Image', description: 'Please upload an image to compress.' });
      return;
    }

    setIsCompressing(true);
    setCompressedPreview(null);
    setCompressedSize(null);

    try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
            const img = document.createElement('img');
            img.onload = () => resolve(img);
            img.onerror = () => reject(new Error('Image failed to load.'));
            img.src = originalPreview;
        });
        
        const outputMimeType = 'image/jpeg'; // Force JPEG for predictable compression

        const blob = compressionMode === 'size'
            ? await compressToTargetSize(img, targetSize, outputMimeType)
            : await compressByQuality(img, quality, originalFile.type);
        
        setCompressedSize(blob.size);
        const reader = new FileReader();
        reader.onloadend = () => {
            setCompressedPreview(reader.result as string);
        };
        reader.readAsDataURL(blob);

    } catch (error: any) {
        toast({ variant: 'destructive', title: 'Error', description: error.message || 'Compression failed.' });
    } finally {
        setIsCompressing(false);
    }
  };
  
  const handleDownload = () => {
    if (!compressedPreview || !originalFile) return;
    const link = document.createElement('a');
    link.href = compressedPreview;
    const finalFilename = outputFilename || getFilenameWithoutExtension(originalFile.name);
    
    // In size mode, we force JPEG, so the extension should be .jpg
    const extension = compressionMode === 'size' ? 'jpg' : originalFile.type.split('/')[1] || 'jpg';
    
    link.download = `${finalFilename}-compressed.${extension}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatFileSize = (bytes: number | null) => {
    if (bytes === null) return 'N/A';
    if (bytes < 1024) return `${bytes} Bytes`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };
  
  const sizeReduction = originalSize && compressedSize ? Math.round(((originalSize - compressedSize) / originalSize) * 100) : 0;

  return (
    <div className="container py-12">
      <div className="mx-auto max-w-4xl">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Image Compressor</h1>
          <p className="mt-4 text-lg text-muted-foreground">Reduce image file size without losing significant quality.</p>
        </div>

        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Upload and Compress</CardTitle>
            <CardDescription>Select an image, choose a compression mode, and compress it.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="image-upload">Upload Image (JPG/PNG)</Label>
              <Input id="image-upload" type="file" accept="image/jpeg,image/png" onChange={handleFileChange} ref={fileInputRef} />
            </div>

            {originalPreview && (
              <div className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                   <div>
                      <h3 className="mb-2 text-center font-semibold">Original ({formatFileSize(originalSize)})</h3>
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                          <Image src={originalPreview} alt="Original" layout="fill" objectFit="contain" />
                      </div>
                   </div>
                   <div>
                      <h3 className="mb-2 text-center font-semibold">Compressed ({formatFileSize(compressedSize)})</h3>
                      <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted/30 flex items-center justify-center">
                        {isCompressing ? (
                           <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
                        ) : compressedPreview ? (
                           <Image src={compressedPreview} alt="Compressed" layout="fill" objectFit="contain" />
                        ) : (
                           <ImageIcon className="h-12 w-12 text-muted-foreground/50" />
                        )}
                      </div>
                      {compressedSize && sizeReduction > 0 && <p className="text-center text-sm font-medium text-green-600 mt-2">~{sizeReduction}% size reduction</p>}
                      {compressedSize && sizeReduction < 0 && <p className="text-center text-sm font-medium text-yellow-600 mt-2">File size may increase for small images</p>}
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
                        className="pl-9 pr-12"
                        placeholder="Enter desired filename"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">.{compressionMode === 'size' ? 'jpg' : (originalFile?.type.split('/')[1] || 'jpg')}</span>
                  </div>
                </div>

                <Tabs value={compressionMode} onValueChange={(value) => setCompressionMode(value as CompressionMode)} className="w-full">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="quality">Quality</TabsTrigger>
                    <TabsTrigger value="size">Target Size</TabsTrigger>
                  </TabsList>
                  <TabsContent value="quality" className="mt-4 space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="quality-slider">Quality: {Math.round(quality * 100)}%</Label>
                        <Slider
                            id="quality-slider"
                            min={0.1}
                            max={1}
                            step={0.05}
                            value={[quality]}
                            onValueChange={(value) => setQuality(value[0])}
                            disabled={isCompressing}
                        />
                    </div>
                  </TabsContent>
                  <TabsContent value="size" className="mt-4 space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="target-size">Target Size (KB)</Label>
                      <div className="relative">
                        <Target className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input 
                            id="target-size"
                            type="number"
                            value={targetSize}
                            onChange={(e) => setTargetSize(Number(e.target.value))}
                            className="pl-9"
                            placeholder="e.g., 100"
                            min="1"
                            disabled={isCompressing}
                        />
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>

                <div className="text-center">
                  <Button onClick={handleCompress} disabled={isCompressing || !originalFile} className="w-full sm:w-auto">
                      <RefreshCw className="mr-2" />
                      {isCompressing ? 'Compressing...' : 'Compress Image'}
                  </Button>
                </div>

              </div>
            )}
          </CardContent>
          <CardFooter className="justify-end">
             <Button onClick={handleDownload} disabled={!compressedPreview || isCompressing}>
                <Download className="mr-2" />
                Download
             </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
