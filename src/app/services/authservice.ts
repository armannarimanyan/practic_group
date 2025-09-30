import { Injectable } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class authservice {
    constructor(){ }
    getToken(): string {
        return localStorage.getItem('accesToken') ||''
    }
}