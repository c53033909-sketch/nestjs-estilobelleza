import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { Cliente } from './entities/cliente.entity';

@Injectable()
export class ClientesService {
  private clientes: Cliente[] = [];
  private nextId = 1;

  create(createClienteDto: CreateClienteDto): Cliente {
    const cliente: Cliente = {
      id: this.nextId++,
      nombre: createClienteDto.nombre,
      telefono: createClienteDto.telefono,
      email: createClienteDto.email ?? '',
      notas: createClienteDto.notas ?? '',
    };
    this.clientes.push(cliente);
    return cliente;
  }

  findAll(): Cliente[] {
    return this.clientes;
  }

  findOne(id: number): Cliente {
    const cliente = this.clientes.find((c) => c.id === id);
    if (!cliente) {
      throw new NotFoundException(`Cliente con id ${id} no encontrado`);
    }
    return cliente;
  }

  update(id: number, updateClienteDto: UpdateClienteDto): Cliente {
    const cliente = this.findOne(id);
    Object.assign(cliente, updateClienteDto);
    return cliente;
  }

  remove(id: number): { message: string } {
    const index = this.clientes.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Cliente con id ${id} no encontrado`);
    }
    this.clientes.splice(index, 1);
    return { message: `Cliente con id ${id} eliminado` };
  }
}