import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {ApiResponse, RegisterCustomer } from '../component/auth-register/auth-register'
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthService {

  constructor(private http:HttpClient){  }

  registerCustomer(formData:RegisterCustomer):Observable<ApiResponse>{
    return this.http.post<ApiResponse>('api/Register',formData);
  }
}
