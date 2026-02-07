import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styles: ``
})
export class AboutComponent {
  team = [
    { name: 'John Smith', role: 'Founder & CEO', experience: '15+ years', color: 'from-blue-900 to-blue-700' },
    { name: 'Emma Wilson', role: 'Head Trainer', experience: '12+ years', color: 'from-orange-500 to-red-500' },
    { name: 'David Chen', role: 'Nutrition Director', experience: '10+ years', color: 'from-green-600 to-teal-500' },
    { name: 'Sarah Johnson', role: 'Operations Manager', experience: '8+ years', color: 'from-purple-600 to-pink-500' }
  ];

  values = [
    { icon: '💪', title: 'Excellence', desc: 'Delivering premium fitness experiences' },
    { icon: '❤️', title: 'Community', desc: 'Building supportive fitness communities' },
    { icon: '🎯', title: 'Results', desc: 'Focused on measurable progress' },
    { icon: '🌟', title: 'Innovation', desc: 'Adopting latest fitness technologies' }
  ];

  milestones = [
    { year: '2015', event: 'PowerFlexGym Founded' },
    { year: '2017', event: 'Expanded to 5 Locations' },
    { year: '2019', event: 'Launched Mobile App' },
    { year: '2021', event: '10,000 Members Milestone' },
    { year: '2023', event: 'International Expansion' },
    { year: '2024', event: 'Digital Platform Launch' }
  ];

  facilities = [
    { name: 'Strength Zone', icon: '🏋️', desc: 'State-of-the-art strength training equipment' },
    { name: 'Cardio Arena', icon: '🏃', desc: 'Latest cardio machines with immersive screens' },
    { name: 'Yoga Studio', icon: '🧘', desc: 'Peaceful space for yoga and meditation' },
    { name: 'Recovery Lounge', icon: '💆', desc: 'Sauna, steam room, and massage chairs' },
    { name: 'Olympic Pool', icon: '🏊', desc: '25-meter indoor heated swimming pool' },
    { name: 'Functional Area', icon: '⚡', desc: 'CrossFit and functional training space' }
  ];
}