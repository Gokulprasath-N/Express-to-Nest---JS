import { IsString, MinLength, IsNotEmpty } from 'class-validator';

// This replaces your Joi Schema for POST requests
export class CreateGenreDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3, { message: 'Name must be at least 3 characters long' })
  name: string;
}