import { RegisterUserDto } from "../dto/register-user.dto";

export type UserRepository = {
  create(data: RegisterUserDto): Promise<{
    userSub?: string;
  }>;
};