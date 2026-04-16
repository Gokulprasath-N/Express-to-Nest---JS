import { PartialType } from '@nestjs/mapped-types';
import { CreateGenreDto } from './create-genre.dto';

// The CLI generates this automatically for PUT/PATCH requests.
// PartialType means "Make all the rules from CreateGenreDto optional".

// If you add a new field to CreateGenreDto, you have to remember to add it to UpdateGenreDto too
// You maintain two copies of the same validation rules

// If you add a new field to CreateGenreDto, you have to remember to add it to UpdateGenreDto too
// You maintain two copies of the same validation rules
export class UpdateGenreDto extends PartialType(CreateGenreDto) {}