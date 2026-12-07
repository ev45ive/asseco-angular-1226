import { Routes } from '@angular/router';
import { DealsListPage } from './features/deals/pages/deals-list-page/deals-list-page';
import { DealTasksList } from './features/deals/ui/deal-tasks-list/deal-tasks-list';
import { DealDetails } from './features/deals/ui/deal-details/deal-details';
import { DealEditor } from './features/deals/ui/deal-editor/deal-editor';

export const routes: Routes = [
  {
    path: 'deals',
    component: DealsListPage,
    children: [
      {
        path: 'details',
        component: DealDetails,
      },
      {
        path: 'editor',
        component: DealEditor,
      },
    ],
  },
  {
    path: 'contacts',
    component: DealTasksList,
  },
];
