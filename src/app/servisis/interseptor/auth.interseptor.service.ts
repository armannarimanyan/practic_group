import { Injectable } from '@angular/core';
import { RequestService } from '../request.service';

@Injectable({
  providedIn: 'root'
})
export class AuthInterseptorService {

constructor(){}

public saveToken(tocen:string):void{
     localStorage.setItem('accessTocen',tocen);
   };


public getToken(): string {
     return localStorage.getItem('accessTocen') || '';
   };
    
};
