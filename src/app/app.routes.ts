import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.Home),
  },
  { path: '**', redirectTo: '' }, // any unknown URL goes back to home
]
