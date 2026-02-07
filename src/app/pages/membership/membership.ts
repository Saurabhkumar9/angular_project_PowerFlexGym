import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MockDataService, Membership } from '../../services/mock-data';

@Component({
  selector: 'app-membership',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './membership.html',
  styles: ``
})
export class MembershipComponent {
  memberships: Membership[] = [];
  selectedPeriod: 'month' | 'year' = 'month';

  features = [
    { icon: '🏋️', text: 'Access to all gym equipment' },
    { icon: '👨‍🏫', text: 'Group fitness classes' },
    { icon: '🏊', text: 'Swimming pool & sauna' },
    { icon: '📱', text: 'Mobile app access' },
    { icon: '🚿', text: 'Locker rooms & showers' },
    { icon: '🅿️', text: 'Free parking' }
  ];

  faqs = [
    {
      question: 'Can I freeze my membership?',
      answer: 'Yes, you can freeze your membership for up to 3 months per year for medical or travel reasons.'
    },
    {
      question: 'Are there any initiation fees?',
      answer: 'No initiation fees for any of our membership plans. The price you see is what you pay.'
    },
    {
      question: 'Can I upgrade or downgrade my plan?',
      answer: 'Yes, you can change your plan at any time. Changes will be reflected in your next billing cycle.'
    },
    {
      question: 'Do you offer corporate memberships?',
      answer: 'Yes, we offer discounted corporate plans for companies with 10+ employees. Contact us for details.'
    }
  ];

  constructor(private mockData: MockDataService) {
    this.memberships = this.mockData.getMemberships();
  }

  getFilteredMemberships() {
    return this.memberships.filter(m => m.period === this.selectedPeriod);
  }

  calculateAnnualPrice(monthlyPrice: number) {
    return Math.floor(monthlyPrice * 12 * 0.8); // 20% discount
  }
}