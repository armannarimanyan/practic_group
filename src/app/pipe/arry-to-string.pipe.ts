import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'arryToString'
})
export class ArryToStringPipe implements PipeTransform {

  transform(value: any): string {
   if(!value){
    return ""
   }
  
  if(Array.isArray(value)){
       return value.map(item => this.transform(item)).join(', ');
  }


    if (typeof value === 'object') {
      if ('name' in value) return value.name;
      if ('id' in value) return String(value.id);
      return JSON.stringify(value); // если объект без name/id
    }

  return String(value)
 }
}
