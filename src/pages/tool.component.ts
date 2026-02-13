
import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ConversionService } from '../services/conversion.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tool',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-16 text-center">
      <!-- Tool Header -->
      <h1 class="text-4xl font-extrabold mb-4 capitalize text-gray-900">{{ readableTitle() }}</h1>
      <p class="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">Fast, free, and secure online conversion tool. Drag and drop your files below.</p>

      <!-- Modern Upload Box -->
      <div class="relative group">
        <!-- Decoration behind -->
        <div class="absolute -inset-1 bg-gradient-to-r from-gray-200 to-gray-100 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
        
        <div class="relative bg-white border-2 border-dashed border-gray-300 rounded-2xl p-12 transition-all duration-300 hover:border-gray-400 hover:shadow-lg">
          
          @if (!file() && !resultUrl()) {
            <div class="space-y-6">
              <div class="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-400">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
                </svg>
              </div>
              <div>
                <label class="cursor-pointer bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800 transition inline-block shadow-md">
                  Choose File
                  <input type="file" (change)="onFileSelected($event)" class="hidden"/>
                </label>
              </div>
              <p class="text-sm text-gray-400">or drag and drop here<br/>Max size 10MB • Auto-delete after 1h</p>
            </div>
          }

          @if (file() && !resultUrl() && !isProcessing()) {
             <div class="py-8">
                <div class="w-16 h-16 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                  {{ file()?.name?.charAt(0) || 'F' }}
                </div>
                <p class="mb-8 font-medium text-lg text-gray-900">{{ file()?.name }}</p>
                <button (click)="convert()" class="bg-black text-white px-10 py-4 rounded-lg text-lg font-bold hover:bg-gray-800 transition shadow-lg w-full sm:w-auto">
                  Convert Now &rarr;
                </button>
             </div>
          }

          @if (isProcessing()) {
             <div class="py-12">
                <div class="w-12 h-12 border-4 border-gray-200 border-t-black rounded-full animate-spin mx-auto mb-4"></div>
                <p class="font-medium text-gray-900">Processing file...</p>
                <p class="text-sm text-gray-500">This might take a few seconds.</p>
             </div>
          }

          @if (resultUrl()) {
            <div class="py-8">
              <div class="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-8 h-8">
                   <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <p class="mb-8 text-green-700 font-bold text-xl">Conversion Successful!</p>
              <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a [href]="resultUrl()" [download]="downloadName()" class="bg-black text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-800 transition shadow-lg">
                  Download File
                </a>
                <button (click)="reset()" class="bg-white text-gray-900 border border-gray-300 px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-50 transition">
                  Convert Another
                </button>
              </div>
            </div>
          }
        </div>
      </div>

      <!-- Simple Error Message -->
      @if (error()) {
         <div class="mt-8 bg-red-50 text-red-600 p-4 rounded-lg border border-red-100 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-5 h-5 mr-2">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clip-rule="evenodd" />
            </svg>
            {{ error() }}
         </div>
      }

      <!-- Simple Info -->
      <div class="text-left mt-24">
        <h2 class="text-2xl font-bold mb-6 text-gray-900">About {{ readableTitle() }}</h2>
        <div class="prose prose-gray max-w-none text-gray-600">
          <p class="mb-4">
            Use this free <strong>{{ readableTitle() }}</strong> tool to handle your files securely. 
            Perfect for <strong>business productivity</strong> and reducing <strong>administrative costs</strong>.
            Our intelligent algorithms ensure the highest quality conversion.
          </p>
          <p>
             We respect your privacy. All files are processed automatically and deleted from our servers permanently after 1 hour.
          </p>
        </div>
        <div class="mt-8 pt-8 border-t border-gray-100 flex gap-4 text-sm">
            <a routerLink="/category/image" class="text-blue-600 hover:underline">Image Tools</a>
            <span class="text-gray-300">|</span>
            <a routerLink="/category/pdf" class="text-blue-600 hover:underline">PDF Tools</a>
        </div>
      </div>
    </div>
  `
})
export class ToolComponent {
  route = inject(ActivatedRoute);
  conversionService = inject(ConversionService);

  toolType = signal('');
  file = signal<File | null>(null);
  isProcessing = signal(false);
  resultUrl = signal<string | null>(null);
  error = signal<string | null>(null);

  constructor() {
    this.route.params.subscribe(params => {
        this.toolType.set(params['type']);
        this.reset();
    });
  }

  readableTitle = computed(() => this.toolType().replace(/-/g, ' '));
  
  downloadName = computed(() => {
    const original = this.file()?.name || 'file';
    const namePart = original.substring(0, original.lastIndexOf('.'));
    const targetExt = this.toolType().split('-to-')[1] || 'pdf';
    return `${namePart}_converted.${targetExt}`;
  });

  onFileSelected(e: Event) {
    const input = e.target as HTMLInputElement;
    if (input.files?.length) {
      this.file.set(input.files[0]);
      this.error.set(null);
    }
  }

  async convert() {
    if (!this.file()) return;
    this.isProcessing.set(true);
    
    try {
        const blob = await this.conversionService.convertFile(this.file()!, this.toolType());
        const url = URL.createObjectURL(blob);
        this.resultUrl.set(url);
    } catch (err) {
        this.error.set('Conversion failed. Please try a different file.');
    } finally {
        this.isProcessing.set(false);
    }
  }

  reset() {
    this.file.set(null);
    this.resultUrl.set(null);
    this.isProcessing.set(false);
    this.error.set(null);
  }
}
