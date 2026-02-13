
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <header class="border-b border-gray-100 bg-white/95 backdrop-blur-sm fixed w-full top-0 z-50">
      <div class="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
        
        <!-- Left: Logo -->
        <a routerLink="/" class="text-xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
          <span class="w-8 h-8 bg-black text-white flex items-center justify-center rounded-lg text-xs font-bold">PDF</span>
          PDF CONVERTOR
        </a>

        <!-- Right: Navigation -->
        <nav class="hidden md:flex space-x-8 text-sm font-medium text-gray-500">
          <a routerLink="/category/image" routerLinkActive="text-black" class="hover:text-black transition-colors">Image Converter</a>
          <a routerLink="/category/pdf" routerLinkActive="text-black" class="hover:text-black transition-colors">PDF & Documents</a>
          <a routerLink="/category/document" routerLinkActive="text-black" class="hover:text-black transition-colors">Ebooks</a>
          <a routerLink="/blog" routerLinkActive="text-black" class="hover:text-black transition-colors">Blog</a>
          <div class="h-4 w-px bg-gray-200"></div>
          <a routerLink="/about" class="hover:text-black transition-colors">About</a>
        </nav>

        <!-- Mobile Menu Icon -->
        <div class="md:hidden">
          <a routerLink="/category/pdf" class="text-sm font-bold text-gray-900">MENU</a>
        </div>
      </div>
    </header>
    <!-- Spacer for fixed header -->
    <div class="h-20"></div>
  `
})
export class HeaderComponent {}
