import { HttpClient } from '@angular/common/http';
import { Inject, inject, Injectable, Service } from '@angular/core';
import { paths } from '@core/model/api.model';

type APIDealPath = paths['/deals']['get'];
type APIDealResponse = APIDealPath['responses']['200']['content']['application/json'];

// @Injectable({providedIn:'root'}) // Shared singleton

@Service()
export class DealsAPI {
  http = inject(HttpClient);

  fetchDeals() {
    // Unicast Observable - LAZY
    const obj = this.http.get<Required<APIDealResponse>>(
      'http://localhost:3000/api' + ('/deals' satisfies keyof paths),
      {
        headers: { Authorization: `Bearer ${'mock-access-u1'}` },
      },
    );

    const sub = obj.subscribe(console.log); // ^-----O---O---O--|>
    sub.unsubscribe(); // const huston = new AbortController();

    obj.subscribe({
      next: (event) => console.log(event),
      error: (error) => console.log(error),
      complete: () => console.log('koniec'),
    });
  }
}
