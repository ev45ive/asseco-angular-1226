import { Routes } from '@angular/router';
import { DealsListPage } from './features/deals/pages/deals-list-page/deals-list-page';
import { DealTasksList } from './features/deals/ui/deal-tasks-list/deal-tasks-list';
import { DealDetails } from './features/deals/ui/deal-details/deal-details';
import { DealEditor } from './features/deals/ui/deal-editor/deal-editor';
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
    component: DealTasksList,
  },
  {
    path: '**',
    component: PageNotFound,
  },
];
