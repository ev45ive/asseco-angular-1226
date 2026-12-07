import { Routes } from '@angular/router';
import { DealsListPage } from './features/deals/pages/deals-list-page/deals-list-page';
import { DealTasksList } from './features/deals/ui/deal-tasks-list/deal-tasks-list';

export const routes: Routes = [
  {
    path: 'deals',
    component: DealsListPage,
  },
  {
    path: 'contacts',
    component: DealTasksList,
  },
  {
    path: 'deals',
    component: DealsListPage,
  },
];
