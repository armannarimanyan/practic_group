import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebarcomponent } from '../../partials/sidebar/sidebarcomponent/sidebarcomponent';


@Component({
  selector: 'app-admin',
  imports: [RouterOutlet,Sidebarcomponent],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
  standalone: true
})
export class Admin {

}
