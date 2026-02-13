
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="max-w-6xl mx-auto px-4 py-16">
      <div class="mb-12 text-center">
        <h1 class="text-4xl font-bold text-gray-900 mb-4 capitalize">{{ title() }} Tools</h1>
        <p class="text-gray-500 max-w-2xl mx-auto">Select a tool from the list below to start your conversion instantly.</p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        @for (tool of tools(); track tool.link) {
          <a [routerLink]="tool.link" class="block p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition duration-300 bg-white group">
            <h3 class="font-bold text-lg mb-2 text-gray-900 group-hover:text-blue-600 transition">{{ tool.name }}</h3>
            <p class="text-sm text-gray-500 mb-6">Convert files securely and fast.</p>
            <div class="inline-flex items-center text-sm font-bold text-gray-900">
              Start Converting 
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-4 h-4 ml-1 group-hover:translate-x-1 transition">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </div>
          </a>
        }
      </div>
      
      <div class="mt-16 text-center">
        <a routerLink="/" class="text-sm font-bold text-gray-500 hover:text-gray-900 transition">&larr; Back to Home</a>
      </div>
    </div>
  `
})
export class CategoryComponent {
  route = inject(ActivatedRoute);
  title = signal('');
  tools = signal<any[]>([]);

  constructor() {
    this.route.params.subscribe(params => {
      const id = params['id'];
      if (id === 'image') {
        this.title.set('Image Converter');
        this.tools.set([
          { name: 'WEBP to PNG', link: '/tool/webp-to-png' },
          { name: 'JFIF to PNG', link: '/tool/jfif-to-png' },
          { name: 'PNG to SVG', link: '/tool/png-to-svg' },
          { name: 'HEIC to JPG', link: '/tool/heic-to-jpg' },
          { name: 'HEIC to PNG', link: '/tool/heic-to-png' },
          { name: 'WEBP to JPG', link: '/tool/webp-to-jpg' },
          { name: 'JPG to PDF', link: '/tool/jpg-to-pdf' }
        ]);
      } else if (id === 'pdf') {
        this.title.set('PDF & Documents');
        this.tools.set([
          { name: 'PDF Converter', link: '/tool/pdf-converter' },
          { name: 'PDF to Word', link: '/tool/pdf-to-word' },
          { name: 'PDF to JPG', link: '/tool/pdf-to-jpg' },
          { name: 'PDF to EPUB', link: '/tool/pdf-to-epub' },
          { name: 'EPUB to PDF', link: '/tool/epub-to-pdf' },
          { name: 'DOCX to PDF', link: '/tool/docx-to-pdf' },
          { name: 'HEIC to PDF', link: '/tool/heic-to-pdf' },
          { name: 'Merge PDF', link: '/tool/merge-pdf' },
          { name: 'Split PDF', link: '/tool/split-pdf' }
        ]);
      } else {
        this.title.set('Document Converter');
        this.tools.set([
           { name: 'DOCX to PDF', link: '/tool/docx-to-pdf' },
           { name: 'PDF to Word', link: '/tool/pdf-to-word' }
        ]);
      }
    });
  }
}
