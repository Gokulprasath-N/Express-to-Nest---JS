import { Module } from '@nestjs/common';
import { GenresService } from './genres.service';
import { GenresController } from './genres.controller';

// This file simply bundles the Controller and Service together
// so NestJS knows they exist.
@Module({
  controllers: [GenresController],
  providers: [GenresService],
})
export class GenresModule {}

