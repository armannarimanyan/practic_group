import { Component, Input, OnInit } from '@angular/core';
import { TableSetingsInterfeis } from '../../../interfeisis/table-setings.interfeis';
import { RequestService } from '../../../servisis/request.service';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-table',
  imports: [MatTableModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent {

  // @Input() settings!: TableSetingsInterfeis;
  data: Array<string> = ['test1','test2','test3','test4','test5'];
  displayedColumns: Array<string> = []


  constructor(private requestServis: RequestService){
   
  }

  // ngOnInit(): void {
  //   if(!this.settings){
  //     return;
  //   }
  //   this.displayedColumns = this.settings.dataStructure.map((item) => item.key)
  //   this.getData()
  // }



  // getData(): void{
  //     this.requestServis.get(this.settings.endpoint)
  //     .subscribe((data: any) => {
  //      this.data = data[this.settings.endpoint]
  //     })
  //     console.log(this.data)
  // }


  // getData():void{
  //   this.requestServis.get('/auth/users').subscribe((data:any) => {
  //     console.log(data)
  //   })
  // }

}
