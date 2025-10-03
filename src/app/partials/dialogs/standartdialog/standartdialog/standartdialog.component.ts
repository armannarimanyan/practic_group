import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-standartdialog',
   standalone: true,
  imports: [MatDialogModule, MatDialogModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule],
  templateUrl: './standartdialog.component.html',
  styleUrls: ['./standartdialog.component.scss']
})
export class StandartdialogComponent {

  dataUsers: Array<{
    lastName: string,
    frstName:string,
    email:string}> = [];

  user = {
    lastName: '',
    frstName:'',
    email:''
  }

  name:string='';

  animal:string | null = null;

  constructor(
    public dialogRef: MatDialogRef<StandartdialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}


   pickAnimal() {
    this.animal = this.name;
   };

  submitUser():void {
    this.dataUsers.push(this.user)
    console.log(this.dataUsers);
  }
  

    close() {
    this.dialogRef.close(this.animal);
  }


}
