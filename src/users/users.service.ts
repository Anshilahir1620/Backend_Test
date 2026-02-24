import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from './entities/user.entity';
import { Role } from '../roles/entities/role.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private userRepo: Repository<User>,

    @InjectRepository(Role)
    private roleRepo: Repository<Role>,
  ) {}

  async create(dto: CreateUserDto) {
    const role = await this.roleRepo.findOne({ where: { id: dto.roleId } });

    if (!role) throw new BadRequestException('Role not found');

    
    const user = this.userRepo.create({
      name: dto.name,
      email: dto.email,
      password: dto.password,
      role,
    });

    return this.userRepo.save(user);
  }

  findAll() {
    return this.userRepo.find();
  }

  checkLogin(email: string) {
    return this.userRepo.findOne({
      where: { email },
      relations: ['role'],
    });
  }
}