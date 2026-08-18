import { registerUser } from "../../application/register-user/usecases/register-user";
import { createCognitoUserRepository } from "../../infrastructure/cognito/cognito-user.repository";
import { RegisterUserDto } from "../../application/register-user/dto/register-user.dto";
import { logger } from "../../shared/logger/logger";

const userRepository = createCognitoUserRepository();
const registerUserUseCase = registerUser(userRepository);

export const registerUserController = async (data: RegisterUserDto) => {
  const result = await registerUserUseCase(data);

  logger.info("Usuário criado com sucesso - Controller");
  logger.info(result);

  return result;
};
