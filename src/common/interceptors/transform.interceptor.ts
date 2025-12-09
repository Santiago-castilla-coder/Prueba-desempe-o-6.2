import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, map } from 'rxjs';

@Injectable()
export class TransformInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((response) => {
        /**
         * If the controller or service returns a structured object
         * containing { data, message }, keep both fields.
         * This allows endpoints like AuthService.login() to send custom messages.
         */
        if (response && typeof response === 'object' && 'data' in response) {
          return {
            success: true,
            data: response.data,
            message: response.message ?? null,
          };
        }

        /**
         * If the response is a simple object or array, wrap it in the standard format.
         */
        return {
          success: true,
          data: response,
          message: null,
        };
      }),
    );
  }
}
