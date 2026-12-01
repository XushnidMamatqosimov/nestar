import { Controller, Get } from '@nestjs/common';
import { NestarBathService } from './nestar-bath.service';

@Controller()
export class NestarBathController {
  constructor(private readonly nestarBathService: NestarBathService) {}

  @Get()
  getHello(): string {
    return this.nestarBathService.getHello();
  }
}
