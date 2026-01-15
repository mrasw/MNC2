import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BooksModule } from './books/books.module';
import typeorm from './config/typeorm';


@Module({
  imports: [
    
    ConfigModule.forRoot({
      isGlobal: true,
      load: [typeorm],
    }),

    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const config = configService.get('typeorm');
        
        if (!config) {
          throw new Error('TypeORM configuration not found');
        }
        
        return {
          ...config,
          entities: config.entities || ["dist/**/*.entity{.ts,.js}"],
          migrations: config.migrations || ["dist/migrations/*{.ts,.js}"],
          synchronize: config.synchronize ?? process.env.NODE_ENV === 'development',
        };
      },
    }),

    UserModule, 

    BooksModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
