import { APIGatewayProxyEvent, APIGatewayProxyResult } from "aws-lambda";
import { ZodError } from "zod";
import { registerUserController } from "./interfaces/controllers/register-user.controller";
import { registerUserSchema } from "./interfaces/schemas/register-user.schema";
import { errorResponse, successResponse } from "./interfaces/response/http.response";
import { logger } from "./shared/logger/logger";

export const handler = async (
  event: APIGatewayProxyEvent,
): Promise<APIGatewayProxyResult> => {
  try {

    logger.info("Iniciando criação de usuário");

    const payload = JSON.parse(event.body ?? "{}");
    const body = registerUserSchema.parse(payload);
    const result = await registerUserController(body);

    logger.info(result);

    return successResponse({
      statusCode: 201, // colocar em uma constant depois...
      message: "User created successfully. You will receive an email. E Deus é bom demais!",
      user: result,
    });

  } catch (error: unknown) {

    if (error instanceof ZodError) {
      const message = error.issues[0]?.message ?? "Dados inválidos";

      logger.warn(message);
      return errorResponse(message, 400);
    }

    const message =
      error instanceof Error ? error.message : "Erro interno do servidor";

    logger.error(message);

    return errorResponse(message, 500);
    
  }
};
