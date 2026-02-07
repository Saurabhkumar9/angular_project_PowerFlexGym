import { Routes } from '@angular/router';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { DashboardLayoutComponent } from './dashboard-layout/dashboard-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', loadComponent: () => import('../app/pages/home/home').then(m => m.HomeComponent) },
      { path: 'about', loadComponent: () => import('../app/pages/about/about').then(m => m.AboutComponent) },
      { path: 'classes', loadComponent: () => import('../app/pages/classes/classes').then(m => m.ClassesComponent) },
      { path: 'membership', loadComponent: () => import('../app/pages/membership/membership').then(m => m.MembershipComponent) },
      { path: 'trainers', loadComponent: () => import('../app/pages/trainers/trainers').then(m => m.TrainersComponent) },
      { path: 'blog', loadComponent: () => import('../app/pages/blog/blog').then(m => m.BlogComponent) },
      { path: 'contact', loadComponent: () => import('../app/pages/contact/contact').then(m => m.ContactComponent) },
    ]
  },
  {
    path: 'dashboard',
    component: DashboardLayoutComponent,
    children: [
      { path: '', loadComponent: () => import('../app/pages/dashboard/dashboard').then(m => m.DashboardComponent) },
    ]
  },
  { path: '**', redirectTo: '' }
];