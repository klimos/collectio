import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Collectio } from '../models/collectio';
import { CollectioRequest } from '../models/collectio-request';

@Injectable({
  providedIn: 'root',
})
export class CollectioService {

  constructor(private http: HttpClient) {}

  getCollectios(): Observable<Collectio[]> {
    return this.http.get<Collectio[]>(`/api/collectios`);
  }

  getCollectioById(id: number): Observable<Collectio> {
    return this.http.get<Collectio>(`/api/collectios/${id}`);
}

  createCollectio(collectio: CollectioRequest): Observable<Collectio> {
    return this.http.post<Collectio>(`/api/collectios`, collectio);
  }

  updateCollectio(id: number, collectio: CollectioRequest): Observable<Collectio> {
    return this.http.put<Collectio>(`/api/collectios/${id}`, collectio);
  }

  deleteCollectio(id: number): Observable<void> {
    return this.http.delete<void>(`/api/collectios/${id}`);
  }

}
