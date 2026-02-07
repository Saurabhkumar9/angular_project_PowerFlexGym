import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService, BlogPost } from '../../services/mock-data';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog.html',
  styles: ``
})
export class BlogComponent {
  posts: BlogPost[] = [];
  filteredPosts: BlogPost[] = [];
  
  categories = [
    'All Topics',
    'Nutrition',
    'Training',
    'Lifestyle',
    'Recovery',
    'Wellness',
    'Science'
  ];
  
  selectedCategory = 'All Topics';
  searchQuery = '';

  constructor(private mockData: MockDataService) {
    this.posts = this.mockData.getBlogPosts();
    this.filteredPosts = [...this.posts];
  }

  filterPosts() {
    this.filteredPosts = this.posts.filter(post => {
      // Category filter
      if (this.selectedCategory !== 'All Topics' && post.category !== this.selectedCategory) {
        return false;
      }
      
      // Search filter
      if (this.searchQuery && 
          !post.title.toLowerCase().includes(this.searchQuery.toLowerCase()) &&
          !post.excerpt.toLowerCase().includes(this.searchQuery.toLowerCase()) &&
          !post.author.toLowerCase().includes(this.searchQuery.toLowerCase())) {
        return false;
      }
      
      return true;
    });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.filterPosts();
  }

  onSearchChange(event: Event) {
    this.searchQuery = (event.target as HTMLInputElement).value;
    this.filterPosts();
  }

  featuredPosts = [
    {
      title: 'The Complete Guide to Protein Timing',
      excerpt: 'Learn when and how to consume protein for optimal muscle growth and recovery.',
      category: 'Nutrition',
      readTime: '10 min'
    },
    {
      title: 'Building Mental Toughness in Training',
      excerpt: 'Strategies to overcome mental barriers and push through challenging workouts.',
      category: 'Mindset',
      readTime: '8 min'
    }
  ];
}