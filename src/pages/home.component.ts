
import { Component, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogService } from '../services/blog.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <!-- HERO SECTION -->
    <section class="text-center pt-24 pb-20 px-4 max-w-5xl mx-auto">
      <h1 class="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
        Convert Files Instantly — <br class="hidden md:block"/>
        <span class="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600">Fast, Secure & Free</span>
      </h1>
      <p class="text-lg md:text-xl text-gray-500 mb-10 max-w-2xl mx-auto leading-relaxed">
        The professional PDF Convertor for all your document needs. 
        Transform images, documents, and ebooks without losing quality.
      </p>
      
      <div class="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
        <a routerLink="/tool/pdf-converter" class="w-full sm:w-auto bg-black text-white px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-800 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
          Select Files to Convert
        </a>
        <a routerLink="/category/pdf" class="w-full sm:w-auto bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-lg text-lg font-medium hover:bg-gray-50 transition shadow-sm hover:shadow-md">
          Explore All Tools
        </a>
      </div>

      <div class="text-sm text-gray-500 flex flex-wrap justify-center gap-x-2">
        <span class="font-semibold text-gray-900">Popular:</span> 
        <a routerLink="/tool/jpg-to-pdf" class="hover:text-black hover:underline transition">JPG to PDF</a> • 
        <a routerLink="/tool/pdf-to-word" class="hover:text-black hover:underline transition">PDF to Word</a> • 
        <a routerLink="/tool/merge-pdf" class="hover:text-black hover:underline transition">Merge PDF</a>
      </div>
    </section>

    <!-- TOOL CATEGORY SECTION -->
    <section class="py-20 px-4 bg-white">
      <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        <!-- Image Converter Card -->
        <div class="p-8 rounded-xl border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.08)] transition duration-300 bg-white group">
          <div class="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition duration-300 text-gray-700">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7">
               <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
             </svg>
          </div>
          <h3 class="text-xl font-bold mb-4 text-gray-900">Image Converter</h3>
          <ul class="space-y-3 text-gray-500 mb-8 text-sm font-medium">
            <li><a routerLink="/tool/webp-to-png" class="flex items-center hover:text-black transition"><span class="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>WEBP to PNG</a></li>
            <li><a routerLink="/tool/heic-to-jpg" class="flex items-center hover:text-black transition"><span class="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>HEIC to JPG</a></li>
            <li><a routerLink="/tool/png-to-svg" class="flex items-center hover:text-black transition"><span class="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>PNG to SVG</a></li>
          </ul>
          <a routerLink="/category/image" class="inline-flex items-center text-sm font-bold text-gray-900 border-b-2 border-transparent group-hover:border-black transition pb-0.5">View Image Tools <span class="ml-1">&rarr;</span></a>
        </div>

        <!-- PDF Converter Card -->
        <div class="p-8 rounded-xl border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.08)] transition duration-300 bg-white group">
          <div class="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition duration-300 text-gray-700">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7">
               <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
             </svg>
          </div>
          <h3 class="text-xl font-bold mb-4 text-gray-900">PDF & Documents</h3>
          <ul class="space-y-3 text-gray-500 mb-8 text-sm font-medium">
            <li><a routerLink="/tool/pdf-to-word" class="flex items-center hover:text-black transition"><span class="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>PDF to Word</a></li>
            <li><a routerLink="/tool/merge-pdf" class="flex items-center hover:text-black transition"><span class="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>Merge PDF</a></li>
            <li><a routerLink="/tool/split-pdf" class="flex items-center hover:text-black transition"><span class="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>Split PDF</a></li>
          </ul>
          <a routerLink="/category/pdf" class="inline-flex items-center text-sm font-bold text-gray-900 border-b-2 border-transparent group-hover:border-black transition pb-0.5">View PDF Tools <span class="ml-1">&rarr;</span></a>
        </div>

        <!-- Ebook Converter Card -->
        <div class="p-8 rounded-xl border border-gray-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] hover:shadow-[0_4px_25px_rgb(0,0,0,0.08)] transition duration-300 bg-white group">
          <div class="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition duration-300 text-gray-700">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-7 h-7">
               <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
             </svg>
          </div>
          <h3 class="text-xl font-bold mb-4 text-gray-900">Ebook Converter</h3>
          <ul class="space-y-3 text-gray-500 mb-8 text-sm font-medium">
            <li><a routerLink="/tool/epub-to-pdf" class="flex items-center hover:text-black transition"><span class="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>EPUB to PDF</a></li>
            <li><a routerLink="/tool/pdf-to-epub" class="flex items-center hover:text-black transition"><span class="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>PDF to EPUB</a></li>
            <li><a routerLink="/tool/docx-to-pdf" class="flex items-center hover:text-black transition"><span class="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2"></span>DOCX to PDF</a></li>
          </ul>
          <a routerLink="/category/pdf" class="inline-flex items-center text-sm font-bold text-gray-900 border-b-2 border-transparent group-hover:border-black transition pb-0.5">View Ebook Tools <span class="ml-1">&rarr;</span></a>
        </div>

      </div>
    </section>

    <!-- FEATURES SECTION -->
    <section class="py-24 bg-gray-50 border-t border-gray-100">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div>
            <div class="mx-auto w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-2xl">⚡</div>
            <h4 class="font-bold text-gray-900 mb-2">Fast Conversion</h4>
            <p class="text-sm text-gray-500 leading-relaxed">Cloud-based processing that finishes in seconds.</p>
          </div>
          <div>
            <div class="mx-auto w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-2xl">🔒</div>
            <h4 class="font-bold text-gray-900 mb-2">Secure Processing</h4>
            <p class="text-sm text-gray-500 leading-relaxed">We respect privacy. Files are auto-deleted after 1 hour.</p>
          </div>
          <div>
            <div class="mx-auto w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-2xl">💎</div>
            <h4 class="font-bold text-gray-900 mb-2">Free Tools</h4>
            <p class="text-sm text-gray-500 leading-relaxed">No subscriptions. No watermarks. Just convert.</p>
          </div>
          <div>
            <div class="mx-auto w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6 text-2xl">👤</div>
            <h4 class="font-bold text-gray-900 mb-2">No Registration</h4>
            <p class="text-sm text-gray-500 leading-relaxed">Get started immediately without signing up.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- BLOG PREVIEW SECTION -->
    <section class="py-24 px-4 max-w-6xl mx-auto">
      <div class="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
           <h2 class="text-3xl font-bold text-gray-900 mb-3">Latest Insights</h2>
           <p class="text-gray-500">Expert tips for document management and business productivity.</p>
        </div>
        <a routerLink="/blog" class="text-sm font-bold text-gray-900 hover:text-gray-600 transition underline decoration-2 underline-offset-4">View all articles</a>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        @for (post of recentPosts(); track post.id) {
          <article class="group cursor-pointer">
            <div class="bg-gray-100 aspect-video rounded-xl mb-6 flex items-center justify-center text-gray-300 group-hover:bg-gray-200 transition duration-300 overflow-hidden relative">
              <!-- Geometric Pattern Placeholder -->
              <div class="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-black to-transparent"></div>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-12 h-12">
                <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
            </div>
            <div class="text-xs font-bold text-blue-600 mb-3 uppercase tracking-wider">{{post.category}}</div>
            <h3 class="font-bold text-xl text-gray-900 mb-3 leading-snug group-hover:text-gray-600 transition">
              <a [routerLink]="['/blog', post.slug]">{{ post.title }}</a>
            </h3>
            <p class="text-sm text-gray-500 mb-5 line-clamp-2 leading-relaxed">{{ post.excerpt }}</p>
            <a [routerLink]="['/blog', post.slug]" class="text-xs font-bold uppercase tracking-wide text-gray-900 group-hover:underline">Read Article</a>
          </article>
        }
      </div>
    </section>
  `
})
export class HomeComponent {
  blogService = inject(BlogService);
  recentPosts = computed(() => this.blogService.getPosts().slice(0, 3));
}
