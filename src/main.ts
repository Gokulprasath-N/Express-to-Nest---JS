import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  // 1. Create the application instance
  const app = await NestFactory.create(AppModule);

  // 2. Apply the ValidationPipe GLOBALLY
  // This ensures that ANY incoming request body/params/query are automatically validated
  // useGlobalPipes() --> Applied to every route in the whole app
  // ValidationPipe() --> Reads the DTO class and its decorators
                        // Validates the incoming data against those rules
                        // Automatically rejects with 400 Bad Request if validation fails
  app.useGlobalPipes(new ValidationPipe());

  // 3. Start the server
  // ?? means --> ?? means: "Use the left value, but if it's null or undefined, fall back to the right value." --> null or undefined only we used
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
