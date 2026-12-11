import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AutoresModule } from './autores/autores.module';
import { EditorialesModule } from './editoriales/editoriales.module';
import { CategoriasModule } from './categorias/categorias.module';
import { LibrosModule } from './libros/libros.module';
import { PrestamosModule } from './prestamos/prestamos.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import{ConfigModule,ConfigService}from'@nestjs/config'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal:true
    }),

    TypeOrmModule.forRootAsync({
      inject:[ConfigService],
      useFactory:(config:ConfigService)=>({
      type: 'mysql',
      host:config.get ('DB_HOST'),
      port:config.get ('DB_PORT'),
      username:config.get ('DB_USER'),
      password: config.get ('DB_PASSWORD'),
      database: config.get ('DB_DATABASE'),
      autoLoadEntities: true,
     
      })
    }),
    AutoresModule, 
    EditorialesModule, 
    CategoriasModule,
    LibrosModule,
    PrestamosModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
