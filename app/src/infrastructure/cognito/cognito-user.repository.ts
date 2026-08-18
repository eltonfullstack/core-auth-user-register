import { SignUpCommand } from "@aws-sdk/client-cognito-identity-provider";
import { UserRepository } from "../../application/register-user/ports/user-repository.port";
import { cognito } from "../../config/cognito";

export const createCognitoUserRepository = (): UserRepository => {
  return {
    async create({ email, password }) {
      const command = new SignUpCommand({
        ClientId: "3i4q6j7sfqtavdrt1srsk8u2bj",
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
