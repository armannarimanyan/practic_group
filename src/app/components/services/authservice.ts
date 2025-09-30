import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Authservice {

  constructor() { }

  getToken(): string {
    return localStorage.getItem('accessToken') || ''
  }
}
