import { Component } from '@angular/core';
import { Sidebarcomponent } from "../partials/sidebar/sidebarcomponent/sidebarcomponent";
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admin',
  imports: [Sidebarcomponent, RouterOutlet],
  templateUrl: './admin.html',
  styleUrl: './admin.scss'
})
export class Admin {

}
