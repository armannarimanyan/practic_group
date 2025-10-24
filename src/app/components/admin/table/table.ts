import { JsonPipe, NgIf } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';

import { MatIcon } from "@angular/material/icon";
import { ArrayToStringPipe } from '../../../pipes/array-to-string-pipe';
import { GetpipePipe } from '../../../pipes/getpipe-pipe';
import { RequestService } from '../../../services/requestservice';



@Component({
  selector: 'app-table',
  standalone: true,
  imports: [MatTableModule, JsonPipe, ArrayToStringPipe, GetpipePipe, MatIcon, NgIf],
  templateUrl: './table.html',
  styleUrl: './table.scss'
})
export class TableComponent {
  @Input() delete!: string
  @Input() displayedColumns!: Array<{ key: string, name: string }>
  @Input() set data(source: any) {
    this.dataSource = source;
  };
  dataSource!: any[];

  get datasource(): any[] {
    return this.dataSource;
  }
  constructor(private requestService: RequestService) { }
  
  deleteUser(user: any): void {
    this.requestService.delete(this.delete, user.id).subscribe({
      next: () => {
        this.dataSource = this.dataSource.filter(item => item.id !== user.id);
        window.location.reload()
      },
      error: (err) => {
        console.error('Ошибка при удалении:', err);
      }
    });
  }
}