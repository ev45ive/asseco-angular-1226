import { Route } from '@angular/router';
import { DealsListPage } from './pages/deals-list-page/deals-list-page';
import { DealDetails } from './ui/deal-details/deal-details';
import { DealEditor } from './ui/deal-editor/deal-editor';

export default [
  {
    path: '', /* app routes -> /deals */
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
] satisfies Route[];
