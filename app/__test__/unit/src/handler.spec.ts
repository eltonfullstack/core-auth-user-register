import { ZodError } from "zod";
import { APIGatewayProxyEvent } from "aws-lambda";

import { handler } from "../../../src/handler";
import { registerUserController } from "../../../src/interfaces/controllers/register-user.controller";
import { registerUserSchema } from "../../../src/interfaces/schemas/register-user.schema";
import { logger } from "../../../src/shared/logger/logger";

jest.mock(
  "../../../src/interfaces/controllers/register-user.controller",
  () => ({
    registerUserController: jest.fn(),
  }),
);

jest.mock("../../../src/interfaces/schemas/register-user.schema", () => ({
  registerUserSchema: {
    parse: jest.fn(),
  },
}));

jest.mock("../../../src/shared/logger/logger", () => ({
  logger: {
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
  },
}));

describe("Handler", () => {
  const mockRegisterUserController =
    registerUserController as jest.MockedFunction<
      typeof registerUserController
    >;

  const mockSchemaParse = registerUserSchema.parse as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should create user successfully", async () => {
    const body = {
      email: "user@email.com",
      password: "Password123!",
    };

    const result = {
      userSub: "user-sub-123",
    };

    mockSchemaParse.mockReturnValue(body);

    mockRegisterUserController.mockResolvedValue(result);

    const event = {
      body: JSON.stringify(body),
    } as APIGatewayProxyEvent;

    const response = await handler(event);

    expect(response.statusCode).toBe(201);

    expect(mockSchemaParse).toHaveBeenCalledWith(body);

    expect(mockRegisterUserController).toHaveBeenCalledWith(body);

    expect(logger.info).toHaveBeenCalledWith(
      "Iniciando criação de usuário",
    );

    expect(logger.info).toHaveBeenCalledWith(result);
  });

  it("should return 400 when validation fails", async () => {
    const zodError = new ZodError([
      {
        code: "custom",
        message: "Email inválido",
        path: ["email"],
      },
    ]);

    mockSchemaParse.mockImplementation(() => {
      throw zodError;
    });

    const event = {
      body: JSON.stringify({
        email: "invalid",
        password: "123",
      }),
    } as APIGatewayProxyEvent;

    const response = await handler(event);

    expect(response.statusCode).toBe(400);

    expect(logger.warn).toHaveBeenCalledWith("Email inválido");

    expect(mockRegisterUserController).not.toHaveBeenCalled();
  });

  it("should return 400 when event body is undefined", async () => {
    const zodError = new ZodError([]);

    mockSchemaParse.mockImplementation(() => {
      throw zodError;
    });

    const event = {
      body: undefined,
    } as unknown as APIGatewayProxyEvent;

    const response = await handler(event);

    expect(response.statusCode).toBe(400);

    expect(mockSchemaParse).toHaveBeenCalledWith({});

    expect(logger.warn).toHaveBeenCalledWith("Dados inválidos");
  });

  it("should return 400 when event body is null", async () => {
    const zodError = new ZodError([]);

    mockSchemaParse.mockImplementation(() => {
      throw zodError;
    });

    const event = {
      body: null,
    } as unknown as APIGatewayProxyEvent;

    const response = await handler(event);

    expect(response.statusCode).toBe(400);

    expect(mockSchemaParse).toHaveBeenCalledWith({});

    expect(logger.warn).toHaveBeenCalledWith("Dados inválidos");
  });

  it("should return 500 when an Error is thrown", async () => {
    const error = new Error("Cognito error");

    mockSchemaParse.mockReturnValue({
      email: "user@email.com",
      password: "Password123!",
    });

    mockRegisterUserController.mockRejectedValue(error);

    const event = {
      body: JSON.stringify({
        email: "user@email.com",
        password: "Password123!",
      }),
    } as APIGatewayProxyEvent;

    const response = await handler(event);

    expect(response.statusCode).toBe(500);

    expect(logger.error).toHaveBeenCalledWith("Cognito error");
  });

  it("should return generic 500 error when a non-Error value is thrown", async () => {
    mockSchemaParse.mockReturnValue({
      email: "user@email.com",
      password: "Password123!",
    });

    mockRegisterUserController.mockRejectedValue("unexpected error");

    const event = {
      body: JSON.stringify({
        email: "user@email.com",
        password: "Password123!",
      }),
    } as APIGatewayProxyEvent;

    const response = await handler(event);

    expect(response.statusCode).toBe(500);

    expect(logger.error).toHaveBeenCalledWith(
      "Erro interno do servidor",
    );
  });
});