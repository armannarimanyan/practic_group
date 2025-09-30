import { inject } from '@angular/core';
import { CanActivateFn ,Router} from '@angular/router';
import { Authservice } from '../services/authservice';

export const authguardsGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)
  const auth = inject(Authservice)
  const token = auth.getToken()
  if(token){
    return true
  }else{
    router.navigate(['/login']);
    alert('You dont have a token')
    return false
  }
};
