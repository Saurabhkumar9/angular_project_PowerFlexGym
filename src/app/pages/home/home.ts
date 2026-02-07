import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styles: ``
})
export class HomeComponent {
  features = [
    { icon: '🏋️', title: 'Modern Equipment', desc: 'State-of-the-art fitness machines' },
    { icon: '👨‍🏫', title: 'Expert Trainers', desc: 'Certified professional coaches' },
    { icon: '🧘', title: 'Various Classes', desc: 'Yoga, HIIT, CrossFit & more' },
    { icon: '🏊', title: 'Swimming Pool', desc: 'Olympic-sized swimming facility' }
  ];

  popularClasses = [
    { name: 'HIIT Burn', type: 'HIIT', time: '45 min', trainer: 'Alex Johnson', rating: 4.9 },
    { name: 'Power Yoga', type: 'Yoga', time: '60 min', trainer: 'Sarah Lee', rating: 4.8 },
    { name: 'Strength Lab', type: 'Strength', time: '50 min', trainer: 'Mike Ross', rating: 4.9 },
    { name: 'Spin Extreme', type: 'Cardio', time: '40 min', trainer: 'Lisa Wang', rating: 4.7 }
  ];

  testimonials = [
    { name: 'John D.', text: 'Transformed my body in 3 months! Best decision ever.', role: 'Member for 2 years' },
    { name: 'Maria S.', text: 'The trainers are incredibly supportive and knowledgeable.', role: 'Yoga Enthusiast' },
    { name: 'David L.', text: 'State-of-the-art equipment and clean facilities.', role: 'Bodybuilder' }
  ];
}