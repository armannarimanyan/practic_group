import { AfterViewInit, Component, Input, OnChanges, OnInit, ViewChild } from '@angular/core';
import { RequestService } from '../../../servisis/request.service';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { JsonPipe, NgIf } from '@angular/common';
import { ArryToStringPipe } from "../../../pipe/arry-to-string.pipe";
import { KeysFromColumnsPipe } from "../../../pipe/columspipe.pipe";
import { MatIcon } from "@angular/material/icon";
import { TableSetingsInterfeis } from '../../../interfeisis/table-setings.interfeis';
import { MatDialog } from '@angular/material/dialog';
import { AccrualdialogcomponentComponent } from '../../dialogs/accrualdialogcomponent/accrualdialogcomponent.component';



@Component({
  selector: 'app-table',
  imports: [MatTableModule,  ArryToStringPipe, KeysFromColumnsPipe, MatIcon,NgIf], // JsonPipe,
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss'
})
export class TableComponent  {

  @Input () settings: Array<any> = [];
  @Input () displayedColumns: Array<TableSetingsInterfeis> =[];
  @Input () dilit!: string;
  dataSource!: MatTableDataSource<any>;

  constructor(private requestServis: RequestService, private dialog:MatDialog){}



  deleteRow(row:any): void {
    const endpoint = this.dilit;
    this.requestServis.dilit(endpoint,row.id).subscribe({
      next: () => {
        this.settings = this.settings.filter(item => item.id !== row.id);
        this.dataSource.data = this.settings;
      },
      error: (err) => {
        console.error(err);
      }
    });
  
};




}








