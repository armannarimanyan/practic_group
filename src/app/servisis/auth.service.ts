import { Injectable } from '@angular/core';
import { UserLoginInterfeis } from '../interfeisis/user.login_interfeis';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

 

  constructor() {}


saveToken(tocen:string):void{
     localStorage.setItem('accessTocen',tocen);
   };


getToken(): string {
     return localStorage.getItem('accessTocen') || '';
   };


 removeToken():void{
        localStorage.removeItem('accessTocen')
    }


  

    
}
