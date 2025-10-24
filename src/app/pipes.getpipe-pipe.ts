import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'pipesGetpipe'
})
export class PipesGetpipePipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
