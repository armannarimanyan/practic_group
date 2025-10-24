import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../envoirment/envoirment';

@Injectable({
  providedIn: 'root',
})
export class RequestService {
  constructor(private http: HttpClient) { }

  getRequest(name: String): Observable<any> {
    return this.http.get<any>(`${environment.apiUrl}${name}`);
  }
  post(name: string, data: any): Observable<any> {
    return this.http.post<any>(`${environment.apiUrl}${name}`, data);
  }
  put(name: string, id: number, data: any) {
    return this.http.put<any>(`${environment.apiUrl}${name}`, data);
  }
  delete(name: string, id: number): Observable<any> {
    return this.http.delete<any>(`${environment.apiUrl}${name}/${id}`);
  }
}
