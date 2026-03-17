import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {

  constructor(
    @InjectModel(User.name)
    private userModel: Model<UserDocument>,
  ) {}


  async create(createUserDto: CreateUserDto): Promise<User> {

    const user = new this.userModel(createUserDto);

    return await user.save();
  }


  async findAll(): Promise<User[]> {
    return await this.userModel.find().exec();
  }


  async findById(id: string): Promise<User> {
    const user = await this.userModel.findById(id).exec();
    if (!user) {
        throw new NotFoundException('Usuário não encontrado');
    }

    return user;
  }


  async findByName(name: string): Promise<User[]> {
    return await this.userModel.find({ name: name }).exec();
  }


  async update(id: string, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.userModel
      .findByIdAndUpdate(id, updateUserDto, { new: true })
      .exec();
    if (!user) {
        throw new NotFoundException('Usuário não atualizado');
    }

    return user;
  }

  async  deleteByName(name: string) {
    const users = await this.userModel.find({ name: name }).exec();

    if (!users || users.length === 0) {
      throw new NotFoundException('Usuários não encontrados');
    }

    await Promise.all(
      users.map(user => this.userModel.findByIdAndDelete(user._id))
    );

    return { message: 'Usuários removidos' };

  }

}