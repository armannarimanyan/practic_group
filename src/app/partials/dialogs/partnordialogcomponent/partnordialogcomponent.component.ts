import { NgForOf, NgIf } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule, MatOption } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ButtonComponent } from '../../button/button/button.component';
import { RequestService } from '../../../servisis/request.service';
import { endpointConstants } from '../../../../Const/endpointConstant';
import { PostPartnerDialogInterface } from '../../../interfeisis/postpartnerdialoginterfeis';

@Component({
  selector: 'app-partnordialogcomponent',
  imports: [
    NgIf,
    MatDialogModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    ButtonComponent,
    MatOption,
    MatFormField,
    MatLabel,
    MatInputModule,   
    MatSelectModule,
  ],
  templateUrl: './partnordialogcomponent.component.html',
  styleUrl: './partnordialogcomponent.component.scss'
})
export class PartnordialogcomponentComponent implements OnInit {
  dialogType: string ='partnerType';
  dialogform!: FormGroup;




   constructor(
    public dialogRef: MatDialogRef<PartnordialogcomponentComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private requestService: RequestService
  ) {
    this.dialogType = data.dialogType;
  };

  
ngOnInit(): void {
  if(this.data.type === 'partnerType'){
      this.dialogform = new FormGroup({
        partnerControl: new FormControl('', [Validators.required]),
        companyName: new FormControl('', [Validators.required]),
        email: new FormControl('', [Validators.required,Validators.email]),
        bankCardNum: new FormControl('', [Validators.required, Validators.pattern('^[0-9]*$')]),
        taxpayerRN: new FormControl('', [Validators.required])
      });
    }
}

   get isLegalEntity(): boolean {
    const value = this.dialogform.get('partnerControl')?.value;
    return value === 'IE' || value === 'LLC' || value === 'CJSC';
  }

get isNaturalPerson(): boolean {
    const value = this.dialogform.get('partnerControl')?.value;
    return value === 'NaturalPerson';
  }

  onInput(event: any) {
    const value = event.target.value;
    const numericValue = value.replace(/\D/g, '');
    if (value !== numericValue) {
      event.target.value = numericValue;
    }
  };
  close(): void {
    this.dialogRef.close();
  }

  save(type: string):void{
    if(type === 'partnerType'){
        const valueFromRequest: PostPartnerDialogInterface = {
           email: this.dialogform.value.email,
           name:this.dialogform.value.companyName,
           bankAccountNumber: this.dialogform.value.bankCardNum,
           type: this.dialogform.value.partnerControl,
            };
            this.requestService.post(endpointConstants.partners,valueFromRequest)
            .subscribe({
              next:(respons:any) =>{
               this.dialogRef.close()
              
              }, 
              error: (reject) => {
                  console.log(reject)
                }
             })
        }
        window.location.reload()
  }


}
