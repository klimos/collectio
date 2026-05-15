import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Collection } from '../models/collection';

@Injectable({
  providedIn: 'root',
})
export class CollectionService {

  constructor(private http: HttpClient) {}

  getCollections(): Observable<Collection[]> {
    return this.http.get<Collection[]>(`/api/collections`);
  }

  createCollection(collection: any): Observable<Collection> {
    return this.http.post<Collection>(
      `/api/collections`,
      collection
    );
  }

  updateCollection(id: number, collection: any): Observable<Collection> {
    return this.http.put<Collection>(
      `/api/collections/${id}`,
      collection
    );
  }

  deleteCollection(id: number): Observable<void> {
    return this.http.delete<void>(
      `/api/collections/${id}`
    );
  }

}
