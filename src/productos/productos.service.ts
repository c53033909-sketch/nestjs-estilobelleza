import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { Producto } from './entities/producto.entity';

@Injectable()
export class ProductosService {
  private productos: Producto[] = [];
  private nextId = 1;

  create(createProductoDto: CreateProductoDto): Producto {
    const producto: Producto = {
      id: this.nextId++,
      nombre: createProductoDto.nombre,
      descripcion: createProductoDto.descripcion ?? '',
      precio: createProductoDto.precio,
      stock: createProductoDto.stock,
      categoria: createProductoDto.categoria ?? 'general',
    };
    this.productos.push(producto);
    return producto;
  }

  findAll(): Producto[] {
    return this.productos;
  }

  findOne(id: number): Producto {
    const producto = this.productos.find((p) => p.id === id);
    if (!producto) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
    return producto;
  }

  update(id: number, updateProductoDto: UpdateProductoDto): Producto {
    const producto = this.findOne(id);
    Object.assign(producto, updateProductoDto);
    return producto;
  }

  remove(id: number): { message: string } {
    const index = this.productos.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new NotFoundException(`Producto con id ${id} no encontrado`);
    }
    this.productos.splice(index, 1);
    return { message: `Producto con id ${id} eliminado` };
  }
}