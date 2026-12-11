import {
  ArgumentsHost,
  Catch,
  ConflictException,
  ExceptionFilter,
  HttpStatus,
} from "@nestjs/common";
import { QueryFailedError } from "typeorm";
import type { Response } from "express";

@Catch(QueryFailedError)
export class DatabaseExceptionFilter implements ExceptionFilter<QueryFailedError> {
  catch(exception: QueryFailedError, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    const driverError = exception.driverError as { code?: string; constraint?: string } | undefined;

    if (driverError?.code === "23505") {
      const message =
        driverError.constraint === "UQ_tenants_slug"
          ? "Tenant slug already exists"
          : "A record with the provided values already exists";
      const conflict = new ConflictException(message);
      response.status(conflict.getStatus()).json(conflict.getResponse());
      return;
    }

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: "Internal server error",
    });
  }
}
