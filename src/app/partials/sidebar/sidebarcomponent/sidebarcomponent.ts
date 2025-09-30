import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-sidebarcomponent',
  imports: [NgFor, RouterLink],
  templateUrl: './sidebarcomponent.html',
  styleUrls: ['./sidebarcomponent.scss'], 
  standalone: true,
})
export class Sidebarcomponent {
  constructor(private router: Router) {}

  menuitems = [
    { label: 'Dashboard', icon: '/images/dashboard.png', route: '/admin/dashboard' },
    { label: 'Accruals', icon: '/images/arrows.png', route: '/admin/accruals' },
    { label: 'Streams', icon: '/images/stream.png', route: '/admin/streams' },
    { label: 'Partners', icon: '/images/partners.png', route: '/admin/partners' },
    { label: 'Employees', icon: '/images/employees.png', route: '/admin/employees' },
  ];

  navigatetorouter(route: string) {
    this.router.navigate([route]);
  }

  togleout: boolean = true;
  flag: boolean = true;

  toggle(): void {
    this.flag = !this.flag;
    this.togleout = !this.togleout;
  }
}
