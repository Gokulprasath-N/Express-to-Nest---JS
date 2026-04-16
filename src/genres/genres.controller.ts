import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { GenresService } from './genres.service';
import { CreateGenreDto } from '../dto/create-genre.dto';
import { UpdateGenreDto } from '../dto/update-genre.dto';

@Controller('api/genres')
// we can use export GenresController or like in this below option also
export class GenresController {
  // constructor  → NestJS automatically creates GenresService and injects it here (Dependency Injection).
  //                 Without this, we'd have to manually do: new GenresService() everywhere.
  // private      → TypeScript shorthand. Auto-creates a class property, so we can use this.genresService in all methods.
  //                 Without "private", we'd need to write: this.genresService = genresService; manually.
  // readonly     → Prevents accidental reassignment. this.genresService = somethingElse ← would throw an error.
  constructor(private readonly genresService: GenresService) {}

  @Post()
  // ValidationPipe validates the data
  create(@Body() createGenreDto: CreateGenreDto) {
    return this.genresService.create(createGenreDto);
  }

  @Get()
  findAll() {
    return this.genresService.findAll();
  }

  @Get(':id')
  // ParseIntPipe automatically converts the URL string to a number.
  findOne(@Param('id', ParseIntPipe) id: number) {
    // ParseIntPipe replaces your parseInt(req.params.id)
    return this.genresService.findOne(id);
  }

  @Patch(':id') // The CLI uses Patch instead of Put by default
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateGenreDto: UpdateGenreDto
  ) {
    return this.genresService.update(id, updateGenreDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.genresService.remove(id);
  }
}