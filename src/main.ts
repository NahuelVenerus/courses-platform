import { config } from 'dotenv';
import { resolve } from 'path';

// Load .env from project root (handles running from any directory)
config({ path: resolve(__dirname, '../.env') });

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const port = process.env.PORT ?? 3000;
  await app.listen(port, '0.0.0.0');

  const url = `http://localhost:${port}`;
  console.log(`🚀 Server ready at: ${url}`);
  console.log(`📊 GraphQL endpoint: ${url}/graphql`);
}

bootstrap();
