import { Module } from '@nestjs/common';
import { NestarBathController } from './nestar-bath.controller';
import { NestarBathService } from './nestar-bath.service';

@Module({
  imports: [],
  controllers: [NestarBathController],
  providers: [NestarBathService],
})
export class NestarBathModule {}
