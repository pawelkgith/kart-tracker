import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { QueryFailedError } from 'typeorm';

interface PgError extends Error {
  code?: string;
  detail?: string;
}

@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = "Internal server error";

    if(exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();
      if(typeof res === 'string') {
        message = res;
      } else if(typeof res === 'object' && res !== null && 'message' in res) {
        message = (res as { message: string | string[] }).message;
      }
    }
    else if(exception instanceof QueryFailedError) {
      const pgErr = exception as PgError;

      switch(pgErr.code) {
        case '23505':
          status = HttpStatus.CONFLICT;
          message = "Record with this unique value already exists";
          break;
        case '23503':
          status = HttpStatus.BAD_REQUEST;
          message = "Referenced record does not exist";
          break;
        case '22P02':
          status = HttpStatus.BAD_REQUEST;
          message = "Invalid input syntax";
          break;
        default:
          status = HttpStatus.BAD_REQUEST;
          message = "Database query failed";
          break;
      }
    }

    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}