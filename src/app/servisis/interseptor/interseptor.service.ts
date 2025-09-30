import { HttpEvent, HttpEventType, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { Observable, tap } from "rxjs";
import { AuthInterseptorService } from "./auth.interseptor.service";
import { inject } from "@angular/core";

export function TocenInterseptor(
  req: HttpRequest<unknown>, next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {

  const authToken = inject(AuthInterseptorService).getToken();
  let newReq;


  if(authToken){
      newReq = req.clone({
      headers: req.headers.append('Authotization', 'Bearer' + authToken),
    });
    return next(newReq);
  } else{
     return next(req);
  }
  
  
}



