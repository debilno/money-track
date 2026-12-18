import { ApiProperty } from "@nestjs/swagger";
import { Column, DataType, Model, Table } from "sequelize-typescript";

interface UserCreateAttrs {
  email: string;
  password: string;
}

@Table({ tableName: "users" })
export class User extends Model<User, UserCreateAttrs> {
  @ApiProperty({ example: "1", description: "Уникальный идентификатор" })
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;
  @ApiProperty({ example: "example@mail.com", description: "Уникальный email" })
  @Column({
    type: DataType.STRING,
    unique: true,
    allowNull: false,
  })
  declare email: string;
  @ApiProperty({ example: "qwerty123", description: "Пароль" })
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare password: string;
  @ApiProperty({ example: "999", description: "Баланс пользователя" })
  @Column({
    type: DataType.INTEGER,
  })
  declare balance: number;
}
