import { Injectable } from '@angular/core';
import { envaiments } from '../../envairments/envaiments';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RequestService {

  constructor(private httpClient:HttpClient) { }
  
  public get(endpoint:string): Observable<any>{
    return this.httpClient.get<any>(`${envaiments.apiUarel}${endpoint}`)
  }


 public post(endpoint:string , post: any ): Observable<any>{
   return this.httpClient.post<any>(`${envaiments.apiUarel}${endpoint}`, post)
 }


 public puth(endpoint:string , id:number, data:any):Observable<any>{
       return this.httpClient.put<any>(`${envaiments.apiUarel}${endpoint}/${id}`,data,)
 }


 public dilit(endpoint:string , id:number):Observable<any>{
  return this.httpClient.delete(`${envaiments.apiUarel}${endpoint}/${id}`)
 }





}
