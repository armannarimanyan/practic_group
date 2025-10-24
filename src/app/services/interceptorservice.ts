import { HttpErrorResponse, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { inject } from "@angular/core";
import { catchError, throwError } from "rxjs";
import { authservice } from "./authservice";


export function tokenInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {
  const authToken = inject(authservice).getToken()
    let newreq = req
  if(authToken){
        newreq = req.clone({
        headers: req.headers.append('Authorization', 'Bearer ' + authToken),
    });
  }

  return next(newreq).pipe(catchError((error: HttpErrorResponse) => {
    if(error.status === 401){
        alert('Unauthorized - User not found')
    }else if(error.status === 403){
        alert('Wrong Information')
    }else{
        alert('Internal server error')
    }
    return throwError(() => error)
  }))
  
}
