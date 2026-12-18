import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Route, Router } from '@angular/router';
import { catchError, of } from 'rxjs';
import { ContactsStore } from './data/contacts.store';
import { Contact } from './model/contact';
import { ContactDetailPage } from './pages/contact-detail-page/contact-detail-page';
import { ContactsSearchPage } from './pages/contacts-search-page/contacts-search-page';

// Fills the store cache before the page renders; failures (404) go back to the search
const contactResolver: ResolveFn<Contact> = (route) => {
  const router = inject(Router);
  return inject(ContactsStore)
    .loadContact(route.paramMap.get('contactId') ?? '')
    .pipe(catchError(() => of(new RedirectCommand(router.parseUrl('/contacts')))));
};

export default [
  {
    path: '', /* app routes -> /contacts?q= */
    component: ContactsSearchPage,
  },
  {
    path: ':contactId',
    component: ContactDetailPage,
    resolve: { contact: contactResolver },
  },
] satisfies Route[];
