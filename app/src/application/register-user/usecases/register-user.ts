import { RegisterUserDto } from "../dto/register-user.dto";
import { UserRepository } from "../ports/user-repository.port";

export const registerUser = (userRepository: UserRepository) => async (data: RegisterUserDto) => {
    return userRepository.create(data);
  };
