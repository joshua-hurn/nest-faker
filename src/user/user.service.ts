// src/user/user.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, UpdateResult, DeleteResult } from 'typeorm';
import { User } from './user.entity'; // Assuming you have a User entity
import { CreateUserDto } from './dto/create-user.dto'; // Assuming DTOs exist
import { UpdateUserDto } from './dto/update-user.dto'; // Assuming DTOs exist

@Injectable()
export class UserService {
  // Inject the TypeORM Repository for the User entity
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  // ------------------------------------------------------------------
  // C - CREATE: Saves a new user record to the database
  // ------------------------------------------------------------------
  async create(createUserDto: CreateUserDto): Promise<User> {
    // 1. Create a new User instance (in memory)
    const newUser = this.userRepository.create(createUserDto);

    // 2. Save the instance to the database
    return this.userRepository.save(newUser);
  }

  // ------------------------------------------------------------------
  // R - READ ALL: Fetches all user records
  // ------------------------------------------------------------------
  async findAll(): Promise<User[]> {
    return this.userRepository.find(); // .find() with no arguments returns all records
  }

  // ------------------------------------------------------------------
  // R - READ ONE: Fetches a single user by ID
  // ------------------------------------------------------------------
  async findOne(id: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }

    return user;
  }

  // ------------------------------------------------------------------
  // U - UPDATE: Updates an existing user record
  // ------------------------------------------------------------------
  async update(
    id: string,
    updateUserDto: UpdateUserDto,
  ): Promise<UpdateResult> {
    // Note: The .update() method does not check for existence and returns an UpdateResult
    return this.userRepository.update(id, updateUserDto);
  }

  // ------------------------------------------------------------------
  // D - DELETE: Removes a user record by ID
  // ------------------------------------------------------------------
  async remove(id: string): Promise<DeleteResult> {
    // Note: The .delete() method returns a DeleteResult
    return this.userRepository.delete(id);
  }
}
