import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CollectioType } from '../models/collectio-type';

@Injectable({
  providedIn: 'root',
})
export class CollectioTypeService {

  constructor(private http: HttpClient) {}

  getCollectioTypes(): Observable<CollectioType[]> {
    return this.http.get<CollectioType[]>(`/api/collectio-types`);
  }

  getCollectioTypeById(id: number): Observable<CollectioType> {
    return this.http.get<CollectioType>(`/api/collectio-types/${id}`);
  }

}
