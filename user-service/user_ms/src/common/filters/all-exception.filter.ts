// import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';

// @Catch()
// export class AllExceptionFilter<T> implements ExceptionFilter {
//   catch(exception: T, host: ArgumentsHost) {}
// }

// ------------------------

import { ArgumentsHost, Catch, ExceptionFilter, HttpException, Logger } from '@nestjs/common';
import type { Response } from 'express';

@Catch()   // empty = catch every error
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    let status = 500;
    let message: string | string[] = 'Internal server error';

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const errResponse = exception.getResponse();   // a string or an object
      message = typeof errResponse === 'string' ? errResponse : (errResponse as { message: string | string[] }).message;
    } else {
      this.logger.error(exception);   // unexpected: log it, don't show it to the client
    }

    response.status(status).json({ success: false, statusCode: status, message });
  }
}