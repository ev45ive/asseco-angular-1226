import { Routes } from '@angular/router';
import { PageNotFound } from './core/pages/page-not-found/page-not-found';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/deals',
    pathMatch: 'full',
  },
  {
    path: 'deals',
    loadChildren: () => import('./features/deals/deals.routes'),
  },
  {
    path: 'contacts',
    loadChildren: () => import('./features/contacts/contacts.routes'),
  },
  {
    path: '**',
    component: PageNotFound,
  },
];
