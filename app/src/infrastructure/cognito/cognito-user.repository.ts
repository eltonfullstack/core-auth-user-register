import { SignUpCommand } from "@aws-sdk/client-cognito-identity-provider";
import { UserRepository } from "../../application/register-user/ports/user-repository.port";
import { cognito } from "../../config/cognito";

export const createCognitoUserRepository = (): UserRepository => {
  return {
    async create({ email, password }) {
      const command = new SignUpCommand({
        ClientId: "3a9gel9lgvghes6shhe71qkj1o",
        Username: email,
        Password: password,
        UserAttributes: [
          {
            Name: "email",
            Value: email,
          },
        ],
      });

      const response = await cognito.send(command);

      return {
        userSub: response.UserSub,
      };
    },
  };
};
