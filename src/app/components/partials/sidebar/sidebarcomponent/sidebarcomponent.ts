import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { Iteminterface } from '../../../interfaces/iteminterface';

@Component({
  selector: 'app-sidebarcomponent',
  imports: [],
  templateUrl: './sidebarcomponent.html',
  styleUrl: './sidebarcomponent.scss'
})
export class Sidebarcomponent {
  toggle:boolean = true
  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      this.toggle = false;
    });
  }
  

  togglefunction(){
    this.toggle = !this.toggle
  }

  menuItems:Array<Iteminterface> = [
    {
      title: 'Dashboard',
      imglink: '../images/dashboard.png',
      route: '/admin/dashboard'
    },
    {
      title: 'Accruals',
      imglink: '../images/arrowrightleft.png',
      route: '/admin/accrual'
    },
    {
      title: 'Streams',
      imglink: '../images/streams.png',
      route: '/admin/streams'
    },
    {
      title: 'Partners',
      imglink: '../images/partners.png',
      route: '/admin/partners'
    },
    {
      title: 'Employees',
      imglink: '../images/employees.png',
      route: '/admin/employees'
    }
];


  navigatetorouter(route:string){
    this.router.navigate([route])
  }
}
