import { Column, DataType, Model, Table } from 'sequelize-typescript';
@Table({ tableName: 'users' })
export class Users extends Model {
  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  name: string;
  @Column({
    type: DataType.STRING,
    allowNull: true,
    unique: true,
  })
  email: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  password: string;
  @Column({
    type: DataType.STRING,
  })
  role: string;
}
