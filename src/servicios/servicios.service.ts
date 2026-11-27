import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateServicioDto } from './dto/create-servicio.dto';
import { UpdateServicioDto } from './dto/update-servicio.dto';
import { Servicio } from './entities/servicio.entity';

@Injectable()
export class ServiciosService {
  private servicios: Servicio[] = [];
  private nextId = 1;

  create(createServicioDto: CreateServicioDto): Servicio {
    const servicio: Servicio = {
      id: this.nextId++,
      nombre: createServicioDto.nombre,
      descripcion: createServicioDto.descripcion ?? '',
      precio: createServicioDto.precio,
      duracionMinutos: createServicioDto.duracionMinutos,
      activo: createServicioDto.activo ?? true,
    };
    this.servicios.push(servicio);
    return servicio;
  }

  findAll(): Servicio[] {
    return this.servicios;
  }

  findOne(id: number): Servicio {
    const servicio = this.servicios.find((s) => s.id === id);
    if (!servicio) {
      throw new NotFoundException(`Servicio con id ${id} no encontrado`);
    }
    return servicio;
  }

  update(id: number, updateServicioDto: UpdateServicioDto): Servicio {
    const servicio = this.findOne(id);
    Object.assign(servicio, updateServicioDto);
    return servicio;
  }

  remove(id: number): { message: string } {
    const index = this.servicios.findIndex((s) => s.id === id);
    if (index === -1) {
      throw new NotFoundException(`Servicio con id ${id} no encontrado`);
    }
    this.servicios.splice(index, 1);
    return { message: `Servicio con id ${id} eliminado` };
  }
}