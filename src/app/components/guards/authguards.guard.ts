
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../servisis/auth.service';
import { AuthInterseptorService } from '../../servisis/interseptor/auth.interseptor.service';

export const authguardsGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const auth = inject(AuthInterseptorService)
  const token = auth.getToken()

  

   if(token){
     return true;
   } else{
    router.navigate(['/credlogin']);
    return false;
   }
};
