import { Injectable } from '@angular/core';
import { API_BASE_URL } from './api.config';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

export interface ICustomer {
  id?: number;
  usertype: string;
  name: string;
  email: string;
  contact: number;
  address:string;
  city:string;
  password:string;
}

export interface ILogin{
  email: string;
  
  password:string;
}

@Injectable({
  providedIn: 'root'
})
export class CustomerServiceService {
private apiUrl = `${API_BASE_URL}/customer`
  constructor(private http: HttpClient) { }

  register(customer: ICustomer):Observable<ICustomer> {
    return this.http.post<ICustomer>(`${this.apiUrl}/register`, customer);
  }

  login(request:ILogin):Observable<ICustomer>{
    return this.http.post<ICustomer>(`${this.apiUrl}/login`,request);
  }
  
}
