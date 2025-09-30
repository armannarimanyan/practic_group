import { Component, Input, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-buttoncomponent',
  imports: [MatButtonModule],
  templateUrl: './buttoncomponent.html',
  styleUrl: './buttoncomponent.scss'
})
export class Buttoncomponent implements OnInit {
  @Input() color: 'primary' | 'accent' | 'warn' = 'primary'
  @Input() buttontype: 'stroked' | 'basic' = 'basic'
  @Input() disabled: boolean = false
  @Input() text:string = ''

  ngOnInit(): void {
    console.log(this.color);
    
  }
}
