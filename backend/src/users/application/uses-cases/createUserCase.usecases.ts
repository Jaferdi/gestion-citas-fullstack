import { CreateUserDto } from "src/users/domain/dto/createusers";
import { UsersEntity } from "src/users/domain/entities/user.entity";
import { UserRepository } from "src/users/domain/interfaces/users.repository";
export class CreateuserCase {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(userDto: CreateUserDto): Promise<UsersEntity> {
    const user = new UsersEntity();
    Object.assign(user, userDto);

    if(!user){
      throw new Error('User already exists');
    }

    return this.userRepository.createUser(user);
  }
}
