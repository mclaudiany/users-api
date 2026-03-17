export class CreateUserDto {
  name: string;
  email: string;
  cpf: string;
  age?: number;

  constructor(name: string, email: string, cpf: string) {
    this.name = name;
    this.email = email;
    this.cpf = cpf;
  }

}