import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-dashbord',
  imports: [],
  templateUrl: './dashbord.component.html',
  styleUrl: './dashbord.component.scss'
})
export class DashbordComponent {

selectedAnimal: string | null = null;

  constructor(private dialog: MatDialog) {}

  //   openDialog() {
  //   const dialogRef = this.dialog.open(, {
  //     width: '400px',
      
  //   });

  //   dialogRef.afterClosed().subscribe(result => {
  //     if (result) {
  //       this.selectedAnimal = result;
  //       console.log('Диалог вернул:', result);
  //     } else {
  //       console.log('Диалог закрыт без выбора');
  //     }
  //   });
  // }

}
