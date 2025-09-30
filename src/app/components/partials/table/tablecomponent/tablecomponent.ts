import { Component } from '@angular/core';
import { RequestService } from '../../../services/requesservice';

@Component({
  selector: 'app-tablecomponent',
  imports: [MatTableModule],
  templateUrl: './tablecomponent.html',
  styleUrl: './tablecomponent.scss'
})
export class Tablecomponent {
  title: Array<string> = ['test', 'test1', 'test2', 'test3', 'test4'];
  constructor(private requestService: RequestService){}
}
