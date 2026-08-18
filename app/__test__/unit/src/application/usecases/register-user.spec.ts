import { registerUser } from "../../../../../src/application/register-user/usecases/register-user";
import { RegisterUserDto } from "../../../../../src/application/register-user/dto/register-user.dto";
import { UserRepository } from "../../../../../src/application/register-user/ports/user-repository.port";

describe("RegisterUserUseCase", () => {
  const userRepository: jest.Mocked<UserRepository> = {
    create: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should create a user successfully", async () => {
    const data: RegisterUserDto = {
      email: "user@email.com",
      password: "Password123!",
    };

    const createdUser = {
      userSub: "user-sub-123",
    };

    userRepository.create.mockResolvedValue(createdUser);

    const registerUserUseCase = registerUser(userRepository);

    const result = await registerUserUseCase(data);

    expect(userRepository.create).toHaveBeenCalledTimes(1);
    expect(userRepository.create).toHaveBeenCalledWith(data);
    expect(result).toEqual(createdUser);
  });

  it("should propagate repository errors", async () => {
    const data: RegisterUserDto = {
      email: "user@email.com",
      password: "Password123!",
    };

    const error = new Error("Failed to create user");

    userRepository.create.mockRejectedValue(error);

    const registerUserUseCase = registerUser(userRepository);

    await expect(registerUserUseCase(data)).rejects.toThrow(
      "Failed to create user",
    );

    expect(userRepository.create).toHaveBeenCalledTimes(1);
    expect(userRepository.create).toHaveBeenCalledWith(data);
  });
});
