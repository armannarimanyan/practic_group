import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'getpipe'
})
export class GetpipePipe implements PipeTransform {

  transform(value: Array<{ key: string, name: string }>): string[] {
    if (!Array.isArray(value)) {
      return [];
    }
    return value.map(item => item.key);
  }

}