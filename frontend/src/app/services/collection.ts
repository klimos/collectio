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
    return this.http.get<Collection[]>('/api/collections');
  }

  createCollection(collection: Collection): Observable<Collection> {
    return this.http.post<Collection>(
      '/api/collections',
      collection
    );
  }

  deleteCollection(id: number) {
    return this.http.delete(
      `/api/collections/${id}`
    );
  }

}
