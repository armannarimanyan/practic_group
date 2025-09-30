import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const tokeninterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router)
  const token = localStorage.getItem('accessToken')


  if(req.url.includes('/auth/login')){
    return next(req)
  }
  let authreq;

  if(token){
    authreq = req.clone({
      setHeaders: {Authorization: `Bearer ${token}`}
    })
  }else{
    authreq = req
  }
  return next(authreq).pipe(
    catchError(error => {
      if (error.status === 401) {
        router.navigate(['/login']);
      }
      return throwError(() => error);
    })
  );
};
