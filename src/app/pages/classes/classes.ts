import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService, Class } from '../../services/mock-data';

@Component({
  selector: 'app-classes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './classes.html',
  styles: ``
})
export class ClassesComponent {
  classes: Class[] = [];
  filteredClasses: Class[] = [];
  
  categories = [
    'All Classes',
    'HIIT',
    'Yoga',
    'Strength',
    'Cardio',
    'CrossFit',
    'Pilates',
    'Boxing',
    'Mindfulness'
  ];
  
  difficulties = ['All Levels', 'Beginner', 'Intermediate', 'Advanced'];
  
  selectedCategory = 'All Classes';
  selectedDifficulty = 'All Levels';
  searchQuery = '';

  constructor(private mockData: MockDataService) {
    this.classes = this.mockData.getClasses();
    this.filteredClasses = [...this.classes];
  }

  filterClasses() {
    this.filteredClasses = this.classes.filter(cls => {
      // Category filter
      if (this.selectedCategory !== 'All Classes' && cls.type !== this.selectedCategory) {
        return false;
      }
      
      // Difficulty filter
      if (this.selectedDifficulty !== 'All Levels' && cls.difficulty !== this.selectedDifficulty) {
        return false;
      }
      
      // Search filter
      if (this.searchQuery && 
          !cls.name.toLowerCase().includes(this.searchQuery.toLowerCase()) &&
          !cls.description.toLowerCase().includes(this.searchQuery.toLowerCase()) &&
          !cls.trainer.toLowerCase().includes(this.searchQuery.toLowerCase())) {
        return false;
      }
      
      return true;
    });
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.filterClasses();
  }

  selectDifficulty(difficulty: string) {
    this.selectedDifficulty = difficulty;
    this.filterClasses();
  }

  onSearchChange(event: Event) {
    this.searchQuery = (event.target as HTMLInputElement).value;
    this.filterClasses();
  }

  getProgressPercentage(cls: Class) {
    return (cls.booked / cls.capacity) * 100;
  }

  getRemainingSpots(cls: Class) {
    return cls.capacity - cls.booked;
  }
}