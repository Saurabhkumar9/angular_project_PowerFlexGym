import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styles: ``
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  contactInfo = [
    { icon: '📍', title: 'Visit Us', details: ['123 Fitness Street', 'Wellness City, WC 10001', 'United States'] },
    { icon: '📞', title: 'Call Us', details: ['Main: (555) 123-4567', 'Support: (555) 987-6543', 'Mon-Fri: 5AM-11PM'] },
    { icon: '✉️', title: 'Email Us', details: ['General: info@powerflexgym.com', 'Support: support@powerflexgym.com', 'Careers: careers@powerflexgym.com'] }
  ];

  faqs = [
    { question: 'What are your opening hours?', answer: 'We\'re open 24/7 for premium members. Regular hours: 5AM-11PM daily.' },
    { question: 'Do you offer personal training?', answer: 'Yes! We have certified personal trainers available for 1-on-1 sessions.' },
    { question: 'Is there parking available?', answer: 'Yes, we have free parking for all members and visitors.' },
    { question: 'Can I try before joining?', answer: 'Absolutely! We offer a 7-day free trial for new visitors.' }
  ];

  submitForm() {
    // In a real app, this would submit to a backend
    console.log('Form submitted:', this.formData);
    alert('Thank you for your message! We\'ll get back to you within 24 hours.');
    
    // Reset form
    this.formData = {
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    };
  }
}