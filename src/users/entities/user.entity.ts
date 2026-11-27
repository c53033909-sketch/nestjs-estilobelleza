export class User {
  id: number;
  nombre: string;
  email: string;
  password: string;
  rol: 'admin' | 'estilista' | 'recepcionista';
}