import { Module } from '@nestjs/common';
import { NestarBathController } from './nestar-bath.controller';
import { NestarBathService } from './nestar-bath.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [NestarBathController],
  providers: [NestarBathService],
})
export class NestarBathModule {}
