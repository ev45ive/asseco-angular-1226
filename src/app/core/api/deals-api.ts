import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { paths } from '@core/model/api.model';

type APIDealPath = paths['/deals']['get'];
type APIDealResponse = APIDealPath['responses']['200']['content']['application/json'];

@Service()
export class DealsAPI {
  http = inject(HttpClient);

  fetchDeals() {
    this.http.get<Required<APIDealResponse>>('/deals' satisfies keyof paths);
  }
}
