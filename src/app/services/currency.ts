import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RatesResponse } from '../models/rates';

@Injectable({
  providedIn: 'root',
})
export class Currency {
  private http = inject(HttpClient);
  private api = 'https://api.frankfurter.dev/v1';

  getRates(base: string): Observable<RatesResponse> {
    return this.http.get<RatesResponse>(`${this.api}/latest?base=${base}`);
  }

  getCurrencies(): Observable<Record<string, string>> {
    return this.http.get<Record<string, string>>(`${this.api}/currencies`);
  }
}
