import { Component } from '@angular/core';
import { LoginComponent } from "./login-component/login-component";

@Component({
  selector: 'app-auth',
  imports: [LoginComponent],
  templateUrl: './auth.html',
  styleUrl: './auth.scss'
})
export class Auth {

}
