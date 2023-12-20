import { Injectable } from "@angular/core";
import { HttpInterceptor } from "@angular/common/http";

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: any, next: any) {
    const token = localStorage.getItem("token");

    if (!token) return next.handle(req);

    const authRequest = req.clone({
      headers: req.headers.set("Authorization", "Bearer " + token)
    });
    return next.handle(authRequest);
  }
}
