import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trainers.html',
  styles: ``
})
export class TrainersComponent {
  searchQuery = '';
  
  categories = [
    'All',
    'Strength Training',
    'HIIT & Cardio',
    'Yoga & Pilates',
    'Weight Loss',
    'Bodybuilding',
    'CrossFit'
  ];
  
  selectedCategory = 'All';
  
  trainers = [
    {
      id: 1,
      name: 'Alex Johnson',
      specialty: 'Strength & Conditioning',
      experience: 8,
      rating: 4.9,
      imageColor: 'from-blue-900 to-blue-700',
      tags: ['Strength', 'Weightlifting', 'Bodybuilding'],
      description: 'Specialized in strength training and body transformation programs.'
    },
    {
      id: 2,
      name: 'Sarah Miller',
      specialty: 'Yoga & Mindfulness',
      experience: 6,
      rating: 4.8,
      imageColor: 'from-purple-600 to-pink-500',
      tags: ['Yoga', 'Pilates', 'Meditation'],
      description: 'Certified yoga instructor with focus on holistic wellness.'
    },
    {
      id: 3,
      name: 'Mike Rodriguez',
      specialty: 'HIIT & CrossFit',
      experience: 10,
      rating: 5.0,
      imageColor: 'from-orange-500 to-red-500',
      tags: ['HIIT', 'CrossFit', 'Cardio'],
      description: 'CrossFit Level 3 trainer with competition experience.'
    },
    {
      id: 4,
      name: 'Lisa Chen',
      specialty: 'Weight Loss & Nutrition',
      experience: 7,
      rating: 4.7,
      imageColor: 'from-green-600 to-teal-500',
      tags: ['Weight Loss', 'Nutrition', 'Cardio'],
      description: 'Nutrition specialist and weight management coach.'
    },
    {
      id: 5,
      name: 'David Park',
      specialty: 'Bodybuilding',
      experience: 12,
      rating: 4.9,
      imageColor: 'from-red-700 to-orange-600',
      tags: ['Bodybuilding', 'Strength', 'Powerlifting'],
      description: 'IFBB Pro with multiple competition wins.'
    },
    {
      id: 6,
      name: 'Emma Wilson',
      specialty: 'Pilates & Flexibility',
      experience: 5,
      rating: 4.8,
      imageColor: 'from-pink-500 to-rose-400',
      tags: ['Pilates', 'Flexibility', 'Rehabilitation'],
      description: 'Focuses on injury prevention and mobility improvement.'
    },
    {
      id: 7,
      name: 'James Taylor',
      specialty: 'Functional Training',
      experience: 9,
      rating: 4.6,
      imageColor: 'from-indigo-600 to-blue-500',
      tags: ['Functional', 'Mobility', 'Strength'],
      description: 'Specializes in functional movement and athletic performance.'
    },
    {
      id: 8,
      name: 'Sophia Martinez',
      specialty: 'Cardio & Endurance',
      experience: 6,
      rating: 4.7,
      imageColor: 'from-cyan-500 to-blue-400',
      tags: ['Cardio', 'Endurance', 'Running'],
      description: 'Marathon runner and endurance training specialist.'
    }
  ];

  get filteredTrainers() {
    let filtered = this.trainers;
    
    if (this.selectedCategory !== 'All') {
      filtered = filtered.filter(trainer => 
        trainer.tags.some(tag => 
          this.selectedCategory.toLowerCase().includes(tag.toLowerCase()) ||
          tag.toLowerCase().includes(this.selectedCategory.toLowerCase())
        )
      );
    }
    
    if (this.searchQuery) {
      filtered = filtered.filter(trainer =>
        trainer.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        trainer.specialty.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        trainer.tags.some(tag => tag.toLowerCase().includes(this.searchQuery.toLowerCase()))
      );
    }
    
    return filtered;
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }
}