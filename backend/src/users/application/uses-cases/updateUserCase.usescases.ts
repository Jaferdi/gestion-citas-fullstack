import { CreateUserDto } from "src/users/domain/dto/createusers";
import { UserRepositoryImpl } from "src/users/infrastructure/repositories/users.repository.impl";

export class UpdateUserUseCase {
  constructor(private readonly userRepository: UserRepositoryImpl) {}

  async execute(id: number , user: CreateUserDto) {
    const userUpdate = await this.userRepository.getUserById(id);
    if (!userUpdate) {
      throw new Error(`User with id ${id} not found`);
    }
        await this.userRepository.updateUser(id,user);
    
  }
}
