import { Component } from '@angular/core';
import {  Router } from '@angular/router';
import { SidebarItemsInterfeis } from '../../../interfeisis/saidbarItmsInterfeis';
import { AuthService } from '../../../servisis/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

  flag:boolean = true;

  dataSidebar: Array<SidebarItemsInterfeis> = [
    {titl: 'Dashbords',
     icon: '../icons/dashboard.png',
     router:'admin/dashbords'
    },
    { titl: 'Accruals',
      icon:'../icons/compare.png',
      router:'admin/accruals'
    },
     { titl: 'Streams',
      icon:"../icons/stream.png",
      router:'admin/streams'
    },
    { titl: 'Partners',
      icon:"../icons/partners.png",
      router:'admin/partners'
    },
    {
      titl:'Employees',
      icon:"../icons/groups.png",
      router:'admin/employees'
    }
  ];




  constructor(private router:Router ,private autServace:AuthService){}

 toggle():void{
   this.flag = !this.flag
 };

  clickRouter(text: string):void {
     this.router.navigate([text])
  };

  logout():void {
    this.router.navigate(['']);
    this.autServace.removeToken();
  }

}
