import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Collection } from '../models/collection';
import { CollectionRequest } from '../models/collection-request';

@Injectable({
  providedIn: 'root',
})
export class CollectionService {

  constructor(private http: HttpClient) {}

  getCollections(): Observable<Collection[]> {
    return this.http.get<Collection[]>(`/api/collections`);
  }

  getCollectionById(id: number): Observable<Collection> {
    return this.http.get<Collection>(`/api/collections/${id}`);
}

  createCollection(collection: CollectionRequest): Observable<Collection> {
    return this.http.post<Collection>(`/api/collections`, collection);
  }

  updateCollection(id: number, collection: CollectionRequest): Observable<Collection> {
    return this.http.put<Collection>(`/api/collections/${id}`, collection);
  }

  deleteCollection(id: number): Observable<void> {
    return this.http.delete<void>(`/api/collections/${id}`);
  }

}
