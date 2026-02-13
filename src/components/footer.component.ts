
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="bg-gray-900 text-gray-400 py-16">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <!-- Column 1 -->
          <div>
            <h5 class="text-white font-bold mb-4">PDF CONVERTOR</h5>
            <p class="text-sm leading-relaxed mb-4">
              Professional file conversion tools for business and personal use. Fast, secure, and always free.
            </p>
          </div>

          <!-- Column 2 -->
          <div>
            <h5 class="text-white font-bold mb-4">Tools</h5>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/category/pdf" class="hover:text-white transition">PDF Converter</a></li>
              <li><a routerLink="/category/image" class="hover:text-white transition">Image Converter</a></li>
              <li><a routerLink="/tool/merge-pdf" class="hover:text-white transition">Merge PDF</a></li>
              <li><a routerLink="/tool/pdf-to-word" class="hover:text-white transition">PDF to Word</a></li>
            </ul>
          </div>

          <!-- Column 3 -->
          <div>
            <h5 class="text-white font-bold mb-4">Company</h5>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/about" class="hover:text-white transition">About Us</a></li>
              <li><a routerLink="/blog" class="hover:text-white transition">Blog</a></li>
              <li><a routerLink="/contact" class="hover:text-white transition">Contact</a></li>
              <li><a routerLink="/privacy" class="hover:text-white transition">Privacy Policy</a></li>
            </ul>
          </div>

          <!-- Column 4 -->
          <div>
             <h5 class="text-white font-bold mb-4">Connect</h5>
             <p class="text-sm mb-4">Stay updated with our latest tools.</p>
             <div class="flex space-x-4">
               <div class="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700 cursor-pointer">X</div>
               <div class="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700 cursor-pointer">in</div>
               <div class="w-8 h-8 bg-gray-800 rounded flex items-center justify-center hover:bg-gray-700 cursor-pointer">fb</div>
             </div>
          </div>

        </div>

        <div class="pt-8 border-t border-gray-800 text-center text-xs">
          &copy; 2026 PDF CONVERTOR. All rights reserved.
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
