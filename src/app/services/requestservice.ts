// import { HttpClient } from "@angular/common/http";
// import { Injectable } from "@angular/core";
// import { Observable } from "rxjs";

// @Injectable({
//     providedIn: 'root'
// })
// export class RequestService {
//     constructor(private http:HttpClient){}


//   getRequest(name:String):Observable<any>{
//     return this.http.get<any>(`${envoirment.apiUrl}${name}`)
//   }
//   post(name:string, data:any):Observable<any>{
//     return this.http.post<any>(`${envoirment.apiUrl}${name}`,data)
//   }
//    put(name:string, id: number,data: any){
//     return this.http.put<any>(`${envoirment.apiUrl}${name}/${name}`,data)
//   }
//     delete(name:string, id:number):Observable<any>{
//     return this.http.delete<any>(`${envoirment.apiUrl}${name}/${id}`)
//   }

// }