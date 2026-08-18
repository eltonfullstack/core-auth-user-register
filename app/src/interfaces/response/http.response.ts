import { APIGatewayProxyResult } from "aws-lambda";

export const successResponse = (
  data: unknown,
  statusCode = 201,
): APIGatewayProxyResult => {
  return {
    statusCode,
    body: JSON.stringify(data),
  };
};

export const errorResponse = (
  message: string,
  statusCode: number,
): APIGatewayProxyResult => {
  return {
    statusCode,
    body: JSON.stringify({
      message,
    }),
  };
};