import { Injectable } from '@nestjs/common';

@Injectable()
export class NestarBathService {
  getHello(): string {
    return 'Hello World From nestar-batch!';
  }
}
