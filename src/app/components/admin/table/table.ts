import { Component } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-table',
  imports: [MatTableModule,MatTabsModule],
  templateUrl: './table.html',
  styleUrl: './table.scss'
})
export class Table {
  title: Array<string> = ['id','firstName','lastName','midName','age'];
  constructor(){}
 }  

