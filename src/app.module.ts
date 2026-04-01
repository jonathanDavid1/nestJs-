import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost', // Como uso WSL con Docker Desktop, localhost funciona
      port: 5432,
      username: 'jonathan', // El usuario que puse en el .yml
      password: 'my_password', // La contraseña que puse en el .yml
      database: 'nest_db', // El nombre de la base de datos
      autoLoadEntities: true, // Esto busca mis "Modelos" automáticamente
      synchronize: true, // IMPORTANTE: Crea las tablas solo al guardar cambios (solo para desarrollo)
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }