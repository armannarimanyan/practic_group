import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class authservice {
    constructor(){ }
    saveToken(token: string):void{
        localStorage.setItem('token',token)
    }
    removeToken(){
        localStorage.removeItem('token')
    }
    getToken(): string {
        return localStorage.getItem('token') ||''
    }
}