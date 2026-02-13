
import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { CategoryComponent } from './pages/category.component';
import { ToolComponent } from './pages/tool.component';
import { BlogListComponent } from './pages/blog-list.component';
import { BlogPostComponent } from './pages/blog-post.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'category/:id', component: CategoryComponent },
  { path: 'tool/:type', component: ToolComponent },
  { path: 'blog', component: BlogListComponent },
  { path: 'blog/:slug', component: BlogPostComponent },
  // Simple placeholders for About/Contact to prevent 404s
  { path: 'about', component: HomeComponent }, 
  { path: 'contact', component: HomeComponent },
  { path: '**', redirectTo: '' }
];
