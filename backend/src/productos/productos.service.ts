import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ProductosService {
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // Consultar todos los productos
  findAll() {
    return this.prisma.producto.findMany();
  }
   
  async buscarProductoInseguro(nombre: string) {
    return this.prisma.$queryRawUnsafe(
      `SELECT * FROM "Producto" WHERE nombre = '${nombre}'`
    );
  }

  // Consultar un producto por ID
  async findOne(id: number) {
    const producto = await this.prisma.producto.findUnique({
      where: { id },
    });

    if (!producto) {
      throw new NotFoundException('Producto no encontrado');
    }

    return producto;
  }

  // Crear un producto
  create(data: {
    nombre: string;
    precio: number;
    stock: number;
  }) {
    return this.prisma.producto.create({
      data: {
        nombre: data.nombre,
        precio: data.precio,
        stock: data.stock,
      },
    });
  }

  // Actualizar un producto
  async update(
    id: number,
    data: {
      nombre?: string;
      precio?: number;
      stock?: number;
    },
  ) {
    await this.findOne(id);

    return this.prisma.producto.update({
      where: { id },
      data,
    });
  }

  // Eliminar un producto
  async remove(id: number) {
    await this.findOne(id);

    return this.prisma.producto.delete({
      where: { id },
    });
  }
}


