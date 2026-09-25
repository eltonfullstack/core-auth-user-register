import { SignUpCommand } from "@aws-sdk/client-cognito-identity-provider";
import { createCognitoUserRepository } from "../../../../../src/infrastructure/cognito/cognito-user.repository";
import { cognito } from "../../../../../src/config/cognito";

jest.mock("../../../../../src/config/cognito", () => ({
  cognito: {
    send: jest.fn(),
  },
}));

describe("CognitoUserRepository", () => {
  const mockSend = cognito.send as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("should create a user successfully", async () => {
    const data = {
      email: "user@email.com",
      password: "Password123!",
    };

    mockSend.mockResolvedValue({
      UserSub: "user-sub-123",
    });

    const repository = createCognitoUserRepository();

    const result = await repository.create(data);

    expect(mockSend).toHaveBeenCalledTimes(1);
    expect(mockSend).toHaveBeenCalledWith(expect.any(SignUpCommand));

    const command = mockSend.mock.calls[0][0] as SignUpCommand;

    expect(command.input).toEqual({
      ClientId: "3a9gel9lgvghes6shhe71qkj1o",
      Username: data.email,
      Password: data.password,
      UserAttributes: [
        {
          Name: "email",
          Value: data.email,
        },
      ],
    });

    expect(result).toEqual({
      userSub: "user-sub-123",
    });
  });

  it("should propagate Cognito errors", async () => {
    const data = {
      email: "user@email.com",
      password: "Password123!",
    };

    const error = new Error("Cognito error");

    mockSend.mockRejectedValue(error);

    const repository = createCognitoUserRepository();

    await expect(repository.create(data)).rejects.toThrow("Cognito error");

    expect(mockSend).toHaveBeenCalledTimes(1);
  });
});
