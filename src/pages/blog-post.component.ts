
import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { BlogService, BlogPost } from '../services/blog.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-post',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    @if (post(); as p) {
      <div class="max-w-3xl mx-auto px-4 py-16">
        <div class="mb-8">
          <a routerLink="/blog" class="text-sm font-bold underline text-black">&larr; Back to Blog</a>
        </div>
        
        <article class="prose prose-slate max-w-none">
          <h1 class="text-3xl font-bold mb-4 text-black">{{ p.title }}</h1>
          <div class="text-sm text-gray-500 mb-8 pb-4 border-b border-gray-200">
            Posted on {{ p.date }} in <span class="font-bold text-black">{{ p.category }}</span>
          </div>
          
          <div [innerHTML]="p.content"></div>
        </article>

        <!-- Minimal CTA -->
        <div class="mt-16 p-8 border border-black text-center">
          <h3 class="font-bold text-xl mb-2">Improve your Business Productivity</h3>
          <p class="text-gray-600 mb-6">Use our free online tools to manage your documents.</p>
          <a routerLink="/" class="inline-block bg-black text-white px-8 py-3 text-sm font-bold hover:bg-gray-800">
            START CONVERTING
          </a>
        </div>
      </div>
    }
  `
})
export class BlogPostComponent {
  route = inject(ActivatedRoute);
  blogService = inject(BlogService);
  post = signal<BlogPost | undefined>(undefined);

  constructor() {
    this.route.params.subscribe(params => {
      const slug = params['slug'];
      this.post.set(this.blogService.getPostBySlug(slug));
    });
  }
}
