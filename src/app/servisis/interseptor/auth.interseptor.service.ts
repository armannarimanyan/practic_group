import { Injectable } from '@angular/core';
import { RequestService } from '../request.service';

@Injectable({
  providedIn: 'root'
})
export class AuthInterseptorService {

constructor(){}

saveToken(tocen:string):void{
     localStorage.setItem('accessTocen',tocen);
   };


getToken(): string {
     return localStorage.getItem('accessTocen') || '';
   };
    
};
