import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCitaDto } from './dto/create-cita.dto';
import { UpdateCitaDto } from './dto/update-cita.dto';
import { Cita } from './entities/cita.entity';

@Injectable()
export class CitasService {
  private citas: Cita[] = [];
  private nextId = 1;

  create(createCitaDto: CreateCitaDto): Cita {
    const cita: Cita = {
      id: this.nextId++,
      clienteId: createCitaDto.clienteId,
      servicioId: createCitaDto.servicioId,
      estilistaId: createCitaDto.estilistaId,
      fechaHora: createCitaDto.fechaHora,
      estado: createCitaDto.estado ?? 'pendiente',
      observaciones: createCitaDto.observaciones ?? '',
    };
    this.citas.push(cita);
    return cita;
  }

  findAll(): Cita[] {
    return this.citas;
  }

  findOne(id: number): Cita {
    const cita = this.citas.find((c) => c.id === id);
    if (!cita) {
      throw new NotFoundException(`Cita con id ${id} no encontrada`);
    }
    return cita;
  }

  update(id: number, updateCitaDto: UpdateCitaDto): Cita {
    const cita = this.findOne(id);
    Object.assign(cita, updateCitaDto);
    return cita;
  }

  remove(id: number): { message: string } {
    const index = this.citas.findIndex((c) => c.id === id);
    if (index === -1) {
      throw new NotFoundException(`Cita con id ${id} no encontrada`);
    }
    this.citas.splice(index, 1);
    return { message: `Cita con id ${id} eliminada` };
  }
}