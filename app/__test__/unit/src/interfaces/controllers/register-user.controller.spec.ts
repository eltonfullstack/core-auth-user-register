const mockRegisterUserUseCase = jest.fn();

jest.mock(
  "../../../../../src/application/register-user/usecases/register-user",
  () => ({
    registerUser: jest.fn(() => mockRegisterUserUseCase),
  }),
);

jest.mock(
  "../../../../../src/infrastructure/cognito/cognito-user.repository",
  () => ({
    createCognitoUserRepository: jest.fn(() => ({
      create: jest.fn(),
    })),
  }),
);

jest.mock("../../../../../src/shared/logger/logger", () => ({
  logger: {
    info: jest.fn(),
  },
}));

import { registerUserController } from "../../../../../src/interfaces/controllers/register-user.controller";
import { logger } from "../../../../../src/shared/logger/logger";

describe("RegisterUserController", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should register a user successfully", async () => {
    const data = {
      email: "user@email.com",
      password: "Password123!",
    };

    const result = {
      userSub: "user-sub-123",
    };

    mockRegisterUserUseCase.mockResolvedValue(result);

    const response = await registerUserController(data);

    expect(response).toEqual(result);

    expect(mockRegisterUserUseCase).toHaveBeenCalledTimes(1);

    expect(mockRegisterUserUseCase).toHaveBeenCalledWith(data);

    expect(logger.info).toHaveBeenCalledWith(
      "Usuário criado com sucesso - Controller",
    );

    expect(logger.info).toHaveBeenCalledWith(result);
  });

  it("should propagate errors from the use case", async () => {
    const data = {
      email: "user@email.com",
      password: "Password123!",
    };

    const error = new Error("Failed to register user");

    mockRegisterUserUseCase.mockRejectedValue(error);

    await expect(registerUserController(data)).rejects.toThrow(
      "Failed to register user",
    );

    expect(mockRegisterUserUseCase).toHaveBeenCalledTimes(1);

    expect(mockRegisterUserUseCase).toHaveBeenCalledWith(data);

    expect(logger.info).not.toHaveBeenCalled();
  });
});