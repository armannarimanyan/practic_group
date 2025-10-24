import { Injectable } from '@angular/core';

import { AccountingInterface } from '../../app/components/interface/accountinginterface';


@Injectable({
  providedIn: 'root'
})

export class DialogService {
  arrayforDialog: Array<AccountingInterface> = []

  addDialog(data: any): void {
    const exists = this.arrayforDialog.some(
      (item) => item.name === data.name
    );
    if(!exists){
      this.arrayforDialog.push(data)
    }else{
      alert('tenc user ka')
    }
  }
  getDialog() {
    return this.arrayforDialog
  }
}