import { Injectable } from '@angular/core';

export interface Class {
  id: number;
  name: string;
  type: string;
  duration: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  trainer: string;
  rating: number;
  description: string;
  schedule: string[];
  capacity: number;
  booked: number;
  color: string;
}

export interface Trainer {
  id: number;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  tags: string[];
  description: string;
  imageColor: string;
  schedule: string[];
}

export interface Membership {
  id: number;
  name: string;
  price: number;
  period: 'month' | 'year';
  features: string[];
  popular: boolean;
  color: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  imageColor: string;
}

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  getClasses(): Class[] {
    return [
      {
        id: 1,
        name: 'HIIT Burn',
        type: 'HIIT',
        duration: '45 min',
        difficulty: 'Advanced',
        trainer: 'Alex Johnson',
        rating: 4.9,
        description: 'High-intensity interval training for maximum calorie burn.',
        schedule: ['Mon 7:00 AM', 'Wed 6:00 PM', 'Fri 5:30 PM'],
        capacity: 20,
        booked: 18,
        color: 'from-orange-500 to-red-500'
      },
      {
        id: 2,
        name: 'Power Yoga',
        type: 'Yoga',
        duration: '60 min',
        difficulty: 'Intermediate',
        trainer: 'Sarah Miller',
        rating: 4.8,
        description: 'Build strength and flexibility with dynamic yoga flows.',
        schedule: ['Tue 8:00 AM', 'Thu 7:00 PM', 'Sat 9:00 AM'],
        capacity: 15,
        booked: 14,
        color: 'from-purple-500 to-pink-500'
      },
      {
        id: 3,
        name: 'Strength Lab',
        type: 'Strength',
        duration: '50 min',
        difficulty: 'Intermediate',
        trainer: 'Mike Rodriguez',
        rating: 4.9,
        description: 'Focus on compound lifts and strength building techniques.',
        schedule: ['Mon 6:00 PM', 'Wed 7:00 AM', 'Fri 6:00 PM'],
        capacity: 12,
        booked: 10,
        color: 'from-blue-600 to-blue-800'
      },
      {
        id: 4,
        name: 'Spin Extreme',
        type: 'Cardio',
        duration: '40 min',
        difficulty: 'Beginner',
        trainer: 'Lisa Chen',
        rating: 4.7,
        description: 'Indoor cycling with energizing music and coaching.',
        schedule: ['Daily 6:00 AM, 12:00 PM, 6:00 PM'],
        capacity: 25,
        booked: 22,
        color: 'from-green-500 to-teal-500'
      },
      {
        id: 5,
        name: 'CrossFit Power',
        type: 'CrossFit',
        duration: '55 min',
        difficulty: 'Advanced',
        trainer: 'David Park',
        rating: 4.9,
        description: 'Functional movements performed at high intensity.',
        schedule: ['Mon-Fri 5:00 PM', 'Sat 10:00 AM'],
        capacity: 18,
        booked: 16,
        color: 'from-red-600 to-orange-500'
      },
      {
        id: 6,
        name: 'Pilates Core',
        type: 'Pilates',
        duration: '50 min',
        difficulty: 'Beginner',
        trainer: 'Emma Wilson',
        rating: 4.6,
        description: 'Core strengthening and posture improvement.',
        schedule: ['Tue 9:00 AM', 'Thu 6:00 PM', 'Sun 10:00 AM'],
        capacity: 10,
        booked: 8,
        color: 'from-pink-500 to-rose-400'
      },
      {
        id: 7,
        name: 'Boxing Fitness',
        type: 'Boxing',
        duration: '50 min',
        difficulty: 'Intermediate',
        trainer: 'James Taylor',
        rating: 4.8,
        description: 'Learn boxing techniques while getting an amazing workout.',
        schedule: ['Mon 7:00 PM', 'Wed 7:00 PM', 'Sat 11:00 AM'],
        capacity: 15,
        booked: 13,
        color: 'from-gray-700 to-gray-900'
      },
      {
        id: 8,
        name: 'Meditation & Mindfulness',
        type: 'Mindfulness',
        duration: '30 min',
        difficulty: 'Beginner',
        trainer: 'Sophia Martinez',
        rating: 4.7,
        description: 'Reduce stress and improve mental clarity.',
        schedule: ['Daily 7:00 AM, 8:00 PM'],
        capacity: 20,
        booked: 15,
        color: 'from-indigo-500 to-purple-500'
      }
    ];
  }

  getTrainers(): Trainer[] {
    return [
      {
        id: 1,
        name: 'Alex Johnson',
        specialty: 'Strength & Conditioning',
        experience: 8,
        rating: 4.9,
        tags: ['Strength', 'Weightlifting', 'Bodybuilding'],
        description: 'Specialized in strength training and body transformation programs.',
        imageColor: 'from-blue-900 to-blue-700',
        schedule: ['Mon-Wed 6AM-2PM', 'Thu-Fri 3PM-9PM']
      },
      {
        id: 2,
        name: 'Sarah Miller',
        specialty: 'Yoga & Mindfulness',
        experience: 6,
        rating: 4.8,
        tags: ['Yoga', 'Pilates', 'Meditation'],
        description: 'Certified yoga instructor with focus on holistic wellness.',
        imageColor: 'from-purple-600 to-pink-500',
        schedule: ['Tue-Thu 7AM-12PM', 'Sat 8AM-2PM']
      },
      {
        id: 3,
        name: 'Mike Rodriguez',
        specialty: 'HIIT & CrossFit',
        experience: 10,
        rating: 5.0,
        tags: ['HIIT', 'CrossFit', 'Cardio'],
        description: 'CrossFit Level 3 trainer with competition experience.',
        imageColor: 'from-orange-500 to-red-500',
        schedule: ['Mon-Fri 5AM-1PM', 'Sat 7AM-11AM']
      },
      {
        id: 4,
        name: 'Lisa Chen',
        specialty: 'Weight Loss & Nutrition',
        experience: 7,
        rating: 4.7,
        tags: ['Weight Loss', 'Nutrition', 'Cardio'],
        description: 'Nutrition specialist and weight management coach.',
        imageColor: 'from-green-600 to-teal-500',
        schedule: ['Mon-Wed 9AM-5PM', 'Thu-Fri 2PM-8PM']
      }
    ];
  }

  getMemberships(): Membership[] {
    return [
      {
        id: 1,
        name: 'Basic',
        price: 29,
        period: 'month',
        features: [
          'Access to gym equipment',
          'Locker room access',
          '2 group classes/month',
          'Basic fitness assessment'
        ],
        popular: false,
        color: 'from-gray-400 to-gray-600'
      },
      {
        id: 2,
        name: 'Premium',
        price: 59,
        period: 'month',
        features: [
          'Unlimited group classes',
          'Access to all facilities',
          'Personalized workout plan',
          'Monthly progress tracking',
          'Sauna & steam room access',
          'Bring a friend twice/month'
        ],
        popular: true,
        color: 'from-orange-500 to-yellow-500'
      },
      {
        id: 3,
        name: 'Ultimate',
        price: 99,
        period: 'month',
        features: [
          'Everything in Premium',
          '4 personal training sessions',
          'Nutrition consultation',
          'Priority class booking',
          'Free towel service',
          'Access to VIP lounge',
          'Massage therapy discount'
        ],
        popular: false,
        color: 'from-blue-900 to-blue-700'
      },
      {
        id: 4,
        name: 'Annual Pro',
        price: 599,
        period: 'year',
        features: [
          'Everything in Ultimate',
          'Save 20% vs monthly',
          'Free fitness tracker',
          'Complimentary supplements',
          'Exclusive member events',
          'Guest passes (10/year)',
          'Advanced body composition analysis'
        ],
        popular: false,
        color: 'from-purple-600 to-pink-500'
      }
    ];
  }

  getBlogPosts(): BlogPost[] {
    return [
      {
        id: 1,
        title: '10 Tips for Effective Weight Loss',
        excerpt: 'Discover science-backed strategies to achieve sustainable weight loss and maintain a healthy lifestyle.',
        category: 'Nutrition',
        date: 'Nov 15, 2024',
        readTime: '5 min',
        author: 'Dr. Sarah Miller',
        imageColor: 'from-green-500 to-teal-500'
      },
      {
        id: 2,
        title: 'Building Your First Workout Routine',
        excerpt: 'A beginner\'s guide to creating an effective workout plan that matches your fitness goals.',
        category: 'Training',
        date: 'Nov 10, 2024',
        readTime: '8 min',
        author: 'Alex Johnson',
        imageColor: 'from-blue-600 to-blue-800'
      },
      {
        id: 3,
        title: 'The Benefits of Morning Workouts',
        excerpt: 'Learn how exercising in the morning can boost your metabolism and improve productivity.',
        category: 'Lifestyle',
        date: 'Nov 5, 2024',
        readTime: '6 min',
        author: 'Mike Rodriguez',
        imageColor: 'from-orange-500 to-yellow-500'
      },
      {
        id: 4,
        title: 'Recovery Techniques for Athletes',
        excerpt: 'Essential recovery methods to prevent injuries and improve performance.',
        category: 'Recovery',
        date: 'Oct 28, 2024',
        readTime: '7 min',
        author: 'Emma Wilson',
        imageColor: 'from-purple-500 to-pink-500'
      },
      {
        id: 5,
        title: 'Meal Prep for Busy Professionals',
        excerpt: 'Simple meal prep strategies to maintain healthy eating habits with a busy schedule.',
        category: 'Nutrition',
        date: 'Oct 20, 2024',
        readTime: '10 min',
        author: 'Lisa Chen',
        imageColor: 'from-red-500 to-orange-400'
      },
      {
        id: 6,
        title: 'Mindfulness in Fitness Training',
        excerpt: 'How incorporating mindfulness can enhance your workout results and mental health.',
        category: 'Wellness',
        date: 'Oct 15, 2024',
        readTime: '6 min',
        author: 'Sophia Martinez',
        imageColor: 'from-indigo-500 to-purple-500'
      }
    ];
  }
}