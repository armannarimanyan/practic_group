import { Component } from '@angular/core';
import { TableComponent } from "../../../../partials/table/table/table.component";
import { TableSetingsInterfeis } from '../../../../interfeisis/table-setings.interfeis';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-acruals',
  imports: [TableComponent,MatTabsModule],
  templateUrl: './acruals.component.html',
  styleUrl: './acruals.component.scss'
})
export class AcrualsComponent {

  settings:TableSetingsInterfeis = {
    endpoint:'/auth/users',
    dataStructure: [
      {name:'No',key:'id'},
      {name:'Product Title', key: 'title'},
      {name: 'Price', key: 'price'}
    ]
  };

}
