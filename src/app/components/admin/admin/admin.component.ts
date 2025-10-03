import { Component } from '@angular/core';
import { SidebarComponent } from '../../../partials/sidebar/sidebar/sidebar.component';
import { RouterOutlet } from '@angular/router';
import { UserLoginInterfeis } from '../../../interfeisis/user.login_interfeis';
import { AuthService } from '../../../servisis/auth.service';


@Component({
  selector: 'app-admin',
  imports: [SidebarComponent, RouterOutlet,],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {

  dataUsers:Array<UserLoginInterfeis> = [];
  

  


  constructor (private autServis:AuthService){
   
  }

}
