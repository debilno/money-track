import { ApiProperty } from "@nestjs/swagger";

export class CreateUserDto {
  @ApiProperty({ example: "example@email.com", description: "Почта" })
  readonly email: string;
  @ApiProperty({ example: "example", description: "Пароль" })
  readonly password: string;
}
