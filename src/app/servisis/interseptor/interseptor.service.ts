import { HttpErrorResponse, HttpEvent, HttpEventType, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { catchError, Observable, tap, throwError } from "rxjs";
import { inject } from "@angular/core";
import { AuthService } from "../auth.service";

export function TocenInterseptor(
  req: HttpRequest<unknown>, next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {

  const authToken = inject(AuthService).getToken();
  let newReq = req;
  
  if(authToken){
      newReq = req.clone({
      headers: req.headers.append('Authorization', 'Bearer ' + authToken),
    });
  }

   return next(newReq).pipe(catchError((error:HttpErrorResponse) => {
     if(error.status === 401){
       alert('duc cuneq pasport')
     } else if(error.status === 403 ){
      alert('saxal informacia')
     } else{
      alert('server error')
     }
     return throwError(() => error)
   }))
  
  
}



