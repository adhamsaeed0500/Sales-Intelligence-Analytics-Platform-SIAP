import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import type { Request, Response } from "express";
import { QueryFailedError } from "typeorm";

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status: number;
    let message: unknown;

    if (exception instanceof QueryFailedError) {
      const driverError = exception.driverError as
        { code?: string; constraint?: string } | undefined;

      if (driverError?.code === "23505") {
        status = HttpStatus.CONFLICT;
        message =
          driverError.constraint === "UQ_tenants_slug"
            ? "Tenant slug already exists"
            : "A record with the provided values already exists";
      } else {
        status = HttpStatus.INTERNAL_SERVER_ERROR;
        message = "Internal server error";
        this.logUnexpectedException(exception);
      }
    } else if (exception instanceof HttpException) {
      status = exception.getStatus();
      message = this.getHttpExceptionMessage(exception);

      if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
        this.logUnexpectedException(exception);
      }
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      message = "Internal server error";
      this.logUnexpectedException(exception);
    }

    response.status(status).json({
      statusCode: status,
      message,
      timestamp: new Date().toISOString(),
      path: request.path,
    });
  }

  private getHttpExceptionMessage(exception: HttpException): unknown {
    const exceptionResponse = exception.getResponse();

    if (typeof exceptionResponse === "string") {
      return exceptionResponse;
    }

    return "message" in exceptionResponse ? exceptionResponse.message : exception.message;
  }

  private logUnexpectedException(exception: unknown): void {
    if (exception instanceof Error) {
      this.logger.error(exception.message, exception.stack);
      return;
    }

    this.logger.error(String(exception));
  }
}
