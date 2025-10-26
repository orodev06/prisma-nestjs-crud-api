import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return '¡Hola! Esta es una aplicación NestJS con Prisma ORM';
  }
}

