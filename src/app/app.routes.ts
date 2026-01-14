
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'main', pathMatch: 'full' },

  {
    path: 'main',
    loadComponent: () =>
      import('./pages/main/main').then(m => m.MainComponent)          // <-- exported class in main.ts
  },
  {
    path: 'partners',
    loadComponent: () =>
      import('./pages/partners/partners').then(m => m.PartnersComponent) // <-- exported class in partners.ts
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about').then(m => m.AboutComponent)        // <-- exported class in about.ts
  },
  {
    path: 'join-us',
    loadComponent: () =>
      import('./pages/join-us/join-us').then(m => m.JoinUsComponent)   // <-- exported class in join-us.ts
  },

  { path: '**', redirectTo: 'main' }
];
