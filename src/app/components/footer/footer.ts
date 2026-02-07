import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './footer.html',
  styles: ``
})
export class FooterComponent {
  quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Classes', path: '/classes' },
    { name: 'Trainers', path: '/trainers' },
    { name: 'Membership', path: '/membership' },
    { name: 'Schedule', path: '/classes' }
  ];

  services = [
    'Personal Training',
    'Group Classes',
    'Nutrition Planning',
    'Yoga & Meditation',
    'Weight Loss Program',
    'Strength Training'
  ];

  supportLinks = [
    'Help Center',
    'Terms of Service',
    'Privacy Policy',
    'FAQ',
    'Contact Support',
    'Community Forum'
  ];

  socialIcons = [
    { icon: '📘', name: 'Facebook' },
    { icon: '📷', name: 'Instagram' },
    { icon: '🐦', name: 'Twitter' },
    { icon: '▶️', name: 'YouTube' },
    { icon: '💼', name: 'LinkedIn' }
  ];
}