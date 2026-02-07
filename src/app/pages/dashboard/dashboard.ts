import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styles: ``
})
export class DashboardComponent {
  menuItems = [
    { icon: '📊', label: 'Overview', active: true },
    { icon: '🏋️', label: 'Workouts' },
    { icon: '🥗', label: 'Nutrition' },
    { icon: '📅', label: 'Schedule' },
    { icon: '🏆', label: 'Achievements' },
    { icon: '👤', label: 'Profile' },
    { icon: '⚙️', label: 'Settings' }
  ];

  stats = [
    { label: 'Current Streak', value: '14 days', icon: '🔥', color: 'from-orange-500 to-red-500' },
    { label: 'Avg Workout', value: '52 min', icon: '⏱️', color: 'from-blue-500 to-cyan-500' },
    { label: 'Calories Burned', value: '8,420', icon: '💪', color: 'from-green-500 to-teal-500' },
    { label: 'Classes Attended', value: '23', icon: '👥', color: 'from-purple-500 to-pink-500' }
  ];

  weeklyActivity = [
    { day: 'Mon', value: 65 },
    { day: 'Tue', value: 85 },
    { day: 'Wed', value: 45 },
    { day: 'Thu', value: 95 },
    { day: 'Fri', value: 70 },
    { day: 'Sat', value: 55 },
    { day: 'Sun', value: 80 }
  ];

  nutrition = [
    { type: 'Protein', value: 40, color: 'bg-blue-500' },
    { type: 'Carbs', value: 35, color: 'bg-orange-500' },
    { type: 'Fats', value: 25, color: 'bg-yellow-500' }
  ];

  recentWorkouts = [
    { name: 'HIIT Burn', type: 'Cardio', duration: '45 min', date: 'Today', calories: 420 },
    { name: 'Strength Lab', type: 'Strength', duration: '60 min', date: 'Yesterday', calories: 380 },
    { name: 'Power Yoga', type: 'Yoga', duration: '50 min', date: '2 days ago', calories: 280 }
  ];

  achievements = [
    { name: 'First Month', icon: '🥇', progress: 100 },
    { name: '50 Workouts', icon: '💯', progress: 84 },
    { name: 'Weight Loss Goal', icon: '⚖️', progress: 65 },
    { name: 'Nutrition Master', icon: '🥗', progress: 45 }
  ];
}