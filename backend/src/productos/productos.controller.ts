

import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  Query,
} from '@nestjs/common';

import { ProductosService } from './productos.service.js';

@Controller('productos')
export class ProductosController {
  constructor(
    private readonly productosService: ProductosService,
  ) {}

  @Get()
  findAll() {
    return this.productosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productosService.findOne(id);
  }

  @Get('semgrep/:nombre1')
  Pruebasemgrep(@Param('nombre1') nombre: string){
  return this.productosService.buscarProductoInseguro(nombre);
}

@Post()
  create(
    @Body()
    data: {
      nombre: string;
      precio: number;
      stock: number;
    },
  ) {
    return this.productosService.create(data);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body()
    data: {
      nombre?: string;
      precio?: number;
      stock?: number;
    },
  ) {
    return this.productosService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.productosService.remove(id);
  }
}


 