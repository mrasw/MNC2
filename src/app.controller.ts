import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { ConfigService, ConfigModule } from '@nestjs/config';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private configService: ConfigService
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  
  @Get('debug-config')
  debugConfig() {
    return {
      // Cek apakah baca .env
      rawEnv: {
        DB_HOST: process.env.DB_HOST,
        DB_PASSWORD: process.env.DB_PASSWORD,
        NODE_ENV: process.env.NODE_ENV,
      },
      
      // Cek configService
      configService: {
        db: this.configService.get('db'),
        node: this.configService.get('node'),
        
        // Cek tiap property
        dbHost: this.configService.get('db.host'),
        dbPort: this.configService.get('db.port'),
        dbUsername: this.configService.get('db.username'),
        dbPassword: this.configService.get('db.password'),
        dbDatabase: this.configService.get('db.database'),
        nodeEnv: this.configService.get('node.env'),
      }
    };
  }
}
