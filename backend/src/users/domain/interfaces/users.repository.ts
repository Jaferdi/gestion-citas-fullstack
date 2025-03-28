import { CreateUserDto } from "../dto/createusers";
import { UpdateUserDto } from "../dto/updateusers";
import { UsersEntity } from "../entities/user.entity";

export interface UserRepository {
  createUser(user: CreateUserDto): Promise<UsersEntity>;
  getAllUsers(): Promise<UsersEntity[]>;
  getUserById(id: number): Promise<UsersEntity |null>;
  updateUser(id: number, user: UpdateUserDto): Promise<UsersEntity|null>;
  deleteUser(id: number): Promise<void>;
  getUserByEmail(email: string): Promise<UsersEntity | null>;
}
