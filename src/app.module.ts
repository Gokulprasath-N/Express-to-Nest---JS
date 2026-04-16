import { Module } from '@nestjs/common';
import { GenresModule } from './genres/genres.module';
import {GenresController } from './genres/genres.controller';
import {GenresService } from './genres/genres.service'
@Module({
  imports: [GenresModule],
  controllers: [GenresController],
  providers: [GenresService],
})
// export the 
export class AppModule {}
