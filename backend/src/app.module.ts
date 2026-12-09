import { Module } from '@nestjs/common';

// Módulo de conexión con PostgreSQL mediante Prisma
import { PrismaModule } from './prisma/prisma.module.js';

// Módulo que maneja los productos y sus endpoints
import { ProductosModule } from './productos/productos.module.js';

@Module({
  imports: [
    PrismaModule,
    ProductosModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}