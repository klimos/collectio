import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Item } from '../models/item';

@Injectable({
  providedIn: 'root',
})
export class ItemService {

  constructor(private http: HttpClient) {}

  getItems(collectionId: number): Observable<Item[]> {
      return this.http.get<Item[]>(
      `/api/items?collectionId=${collectionId}`
    );
  }

  getItem(id: number): Observable<Item> {
    return this.http.get<Item>(`/api/items/${id}`);
  }

  createItem(item: any): Observable<Item> {
    return this.http.post<Item>(
      `/api/items`,
      item
    );
  }

  updateItem(id: number, item: any): Observable<Item> {
    return this.http.put<Item>(
      `/api/items/${id}`,
      item
    );
  }

  deleteItem(id: number): Observable<void> {
    return this.http.delete<void>(
      `/api/items/${id}`
    );
  }

}
