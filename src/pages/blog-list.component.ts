
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BlogService } from '../services/blog.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-list',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="max-w-4xl mx-auto px-4 py-12">
      <div class="mb-8 border-b border-black pb-4">
         <h1 class="text-2xl font-bold">Blog & Resources</h1>
      </div>

      <div class="space-y-8">
        @for (post of posts(); track post.id) {
          <div class="border-b border-gray-200 pb-8 last:border-0">
            <span class="text-xs font-bold text-gray-500 uppercase tracking-wide">{{ post.category }}</span>
            <h2 class="text-xl font-bold mt-1 mb-2">
              <a [routerLink]="['/blog', post.slug]" class="text-black hover:underline">{{ post.title }}</a>
            </h2>
            <p class="text-gray-700 text-sm mb-3">{{ post.excerpt }}</p>
            <a [routerLink]="['/blog', post.slug]" class="text-sm font-bold text-black underline">Read Article</a>
          </div>
        }
      </div>
    </div>
  `
})
export class BlogListComponent {
  blogService = inject(BlogService);
  posts = this.blogService.getPosts();
}
