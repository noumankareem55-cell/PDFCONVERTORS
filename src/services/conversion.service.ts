
import { Injectable } from '@angular/core';

declare var jspdf: any; // Using global UMD build

@Injectable({ providedIn: 'root' })
export class ConversionService {

  async convertFile(file: File, type: string): Promise<Blob> {
    // Simulate network delay for "server-like" feel
    await new Promise(resolve => setTimeout(resolve, 1500));

    if (type === 'jpg-to-pdf' || type === 'png-to-pdf') {
      return this.imageToPdf(file);
    }
    
    if (type === 'webp-to-png' || type === 'jfif-to-png' || type === 'heic-to-png') {
        return this.imageToImage(file, 'image/png');
    }

    if (type === 'webp-to-jpg' || type === 'heic-to-jpg') {
        return this.imageToImage(file, 'image/jpeg');
    }

    // Fallback simulation for server-side only tools (like Word to PDF)
    // In a real app, this would hit the API endpoints described in server-guide.component.ts
    console.warn('This conversion requires backend processing (Node.js/LibreOffice). Simulating success for demo.');
    return file; 
  }

  private imageToImage(file: File, mimeType: string): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            if(ctx) {
                // White background for JPG transparency issues
                if (mimeType === 'image/jpeg') {
                    ctx.fillStyle = '#FFFFFF';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);
                }
                ctx.drawImage(img, 0, 0);
                canvas.toBlob((blob) => {
                    if (blob) resolve(blob);
                    else reject(new Error('Conversion failed'));
                }, mimeType, 0.9);
            } else {
                reject(new Error('Canvas context failed'));
            }
        };
        img.onerror = reject;
        img.src = URL.createObjectURL(file);
    });
  }

  private imageToPdf(file: File): Promise<Blob> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
            try {
                const { jsPDF } = jspdf;
                const doc = new jsPDF();
                const imgProps = doc.getImageProperties(e.target.result);
                const pdfWidth = doc.internal.pageSize.getWidth();
                const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
                doc.addImage(e.target.result, 'JPEG', 0, 0, pdfWidth, pdfHeight);
                const pdfBlob = doc.output('blob');
                resolve(pdfBlob);
            } catch(err) {
                reject(err);
            }
        };
        reader.readAsDataURL(file);
    });
  }
}
