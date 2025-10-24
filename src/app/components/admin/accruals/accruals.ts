import { Component, OnInit } from '@angular/core';
import { TableComponent } from '../table/table';
import { Button } from "../../button/button";
import { MatDialog } from '@angular/material/dialog';
import { MatTableModule } from '@angular/material/table';
import { MatTab, MatTabGroup } from '@angular/material/tabs';
import { RequestService } from '../../../services/requestservice';
import { endpointConstants } from '../../const/endpointconst';

import { AccountingResponse } from '../../interface/accountingresponse';
import { AccountingInterface } from '../../interface/accountinginterface';
import { AccrualsdialogComponent } from './accrualsdialog/accrualsdialog';

@Component({
  selector: 'app-accruals',
  imports: [TableComponent, Button, MatTableModule, MatTabGroup, MatTab],
  templateUrl: './accruals.html',
  styleUrl: './accruals.scss',
  standalone: true
})
export class Accruals implements OnInit {
  constructor(private dialog: MatDialog,private request: RequestService) { 
  }
  usersarr: Array<AccountingInterface>= [];
  activeTabIndex: number = 0;
  get currentTransactionType(): 'INCOME' | 'OUTCOME' {
    return this.activeTabIndex === 0 ? 'INCOME' : 'OUTCOME';
  }

  ngOnInit(): void {
    this.loadAccountingData()
  }

  openDialog(type: string) {
    const dialogRef = this.dialog.open(AccrualsdialogComponent, {
      width: '500px',
      data: { type }
    });

    dialogRef.afterClosed().subscribe(result => {
      console.log('Dialog result:', result);
    });
  }
 displayedColumns: Array<{ key: string, name: string }> = [
    { key: 'id', name: '№' },
    { key: 'amount', name: 'Amount Size' },
    { key: 'transactionType', name: 'Transaction Type' },
    { key: 'partner', name: 'Partner' },
    { key: 'for_date', name: 'Month/Year' },
    { key: 'createdAt', name: 'a was created' },
    { key: 'note', name: 'Comment' },
    {key: 'actions', name: 'delete'}
  ];
  loadAccountingData() {
    const requestBody = {
      filter: {
        transactionType: this.currentTransactionType ,
      },
      page: 1,
      size: 10,
      sort: 'createdAt',
      direction: 'ASC'
    };

    this.request.post(`${endpointConstants.accounting}/filter`, requestBody).subscribe({
      next: (data: AccountingResponse) => {        
        this.usersarr = data.content
        console.log(this.usersarr);
        

      },
      error: (err) => {
        console.error('error with loading user', err);
      },
    });
        this.request.post(`${endpointConstants.partners}/filter`, requestBody).subscribe({
      next: (data: AccountingResponse) => {
       console.log(data.content);
       

      },
      error: (err) => {
        console.error('error with loading user', err);
      },
    });
   
  }
  
}