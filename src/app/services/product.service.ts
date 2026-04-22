import { Injectable } from '@angular/core';
import { ICategory } from './category-service.service';
import { API_BASE_URL } from './api.config';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ISpecificationDTO {
  name: string;
  value: string;
}

export interface IProductDTO {
  name: string;
  price: number;
  stock: number;
  available: boolean;
  sellerId: number;
  categoryId: number;
  imageUrls: string[];
  specifications: ISpecificationDTO[];
}

export interface IProductImage{
  imageUrl: string;
  isPrimary: boolean;
}

export interface IProduct {
  id?: number;
  name: string;
  price: number;
  stock: number;
  available: boolean;
  category: ICategory;
  sellerId: number;
  images: IProductImage[];
  specify: ISpecificationDTO[];
  
}





@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private apiUrl = `${API_BASE_URL}/product`;

  constructor(private http: HttpClient) { }

  addProduct(product: IProductDTO):Observable<IProduct> {
    return this.http.post<IProduct>(this.apiUrl, product);
  }

  getAll(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(this.apiUrl);
  }

  getById(id: number): Observable<IProduct> {
    return this.http.get<IProduct>(`${this.apiUrl}/${id}`);
  }

  getBySellerId(id: number): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(`${this.apiUrl}/seller/${id}`);
  }

  getByCategoryId(id: number): Observable<IProduct[]> {
    return this.http.get<IProduct[]>(`${this.apiUrl}/category/${id}`);
  }

  update(id: number,product:IProductDTO):Observable<IProduct> {
    return this.http.put<IProduct>(`${this.apiUrl}/${id}`,product);
  }

  delete(id: number):Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
