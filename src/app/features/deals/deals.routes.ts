import { inject } from '@angular/core';
import { CanDeactivateFn, ResolveFn, Route } from '@angular/router';
import { DealsListPage } from './pages/deals-list-page/deals-list-page';
import { DealDetails } from './ui/deal-details/deal-details';
import { DealEditor, HasUnsavedChanges } from './ui/deal-editor/deal-editor';
import { DealsStore } from './data/deals.store';
import { Deal } from './model/deal';

const dealResolver: ResolveFn<Deal> = (route) =>
  inject(DealsStore).loadDeal(route.paramMap.get('dealId') ?? '');

const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (editor) =>
  !editor.hasUnsavedChanges() || confirm('Discard unsaved changes?');

export default [
  {
    path: '', /* app routes -> /deals */
    component: DealsListPage,
    children: [
      {
        path: 'new',
        component: DealEditor,
        canDeactivate: [unsavedChangesGuard],
      },
      {
        path: ':dealId',
        component: DealDetails,
        resolve: { deal: dealResolver },
      },
      {
        path: ':dealId/edit',
        component: DealEditor,
        resolve: { deal: dealResolver },
        canDeactivate: [unsavedChangesGuard],
      },
    ],
  },
] satisfies Route[];
