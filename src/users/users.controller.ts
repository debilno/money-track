import { Body, Controller, Get, Post } from "@nestjs/common";
import { CreateUserDto } from "./dto/create-user.dto.js";
import { UsersService } from "./users.service.js";
import { ApiOperation, ApiResponse } from "@nestjs/swagger";
import { User } from "./user.model.js";

@Controller("users")
export class UsersController {
  constructor(private usersService: UsersService) {}

  @ApiOperation({ summary: "Создание пользователя" })
  @ApiResponse({ status: 200, type: User })
  @Post()
  create(@Body() userDto: CreateUserDto) {
    return this.usersService.createUser(userDto);
  }

  @ApiOperation({ summary: "Получение пользователя" })
  @ApiResponse({ status: 200, type: User })
  @Get()
  getAll() {
    return this.usersService.getAllUsers;
  }
}
