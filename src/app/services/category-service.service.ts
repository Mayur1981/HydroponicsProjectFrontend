import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ICategory {
  id?: number;
  name: string;
  imageUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  private baseUrl = `${API_BASE_URL}/categories`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<ICategory []> {
    return this.http.get<ICategory []>(this.baseUrl);
  }

  add(category: ICategory): Observable<ICategory> {
    return this.http.post<ICategory>(this.baseUrl, category);
  }

  update(id: number, category: ICategory): Observable<ICategory> {
    return this.http.put<ICategory>(`${this.baseUrl}/${id}`, category);
  }

  delete(id: number): Observable<String> {
    return this.http.delete<String>(`${this.baseUrl}/${id}`);
  }
}
