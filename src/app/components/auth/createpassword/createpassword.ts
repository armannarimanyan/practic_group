import { Component } from '@angular/core';
import { Buttoncomponent } from "../../partials/buttoncomponentfile/buttoncomponent/buttoncomponent";
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-createpassword',
  imports: [Buttoncomponent,ReactiveFormsModule],
  templateUrl: './createpassword.html',
  styleUrl: './createpassword.scss'
})
export class Createpassword {
  showpassword:boolean = false
  passwordtoggle(){
    this.showpassword = !this.showpassword
  }

  
}
