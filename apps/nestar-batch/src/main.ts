import { NestFactory } from '@nestjs/core';
import { NestarBathModule } from './nestar-bath.module';

async function bootstrap() {
  const app = await NestFactory.create(NestarBathModule);
  await app.listen(process.env.PORT_BATCH ?? 3000);
}
bootstrap();
