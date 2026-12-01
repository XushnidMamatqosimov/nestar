import { NestFactory } from '@nestjs/core';
import { NestarBathModule } from './nestar-bath.module';

async function bootstrap() {
  const app = await NestFactory.create(NestarBathModule);
  await app.listen(process.env.port ?? 3000);
}
bootstrap();
