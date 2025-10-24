import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { authservice } from '../services/authservice';

export const authguardconuards: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const auth = inject(authservice);
  const token = auth.getToken();
  if (token) {
    return true;
  } else {
    router.navigate(['']);
    return false;
  }
};
