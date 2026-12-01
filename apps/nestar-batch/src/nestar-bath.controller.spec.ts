import { Test, TestingModule } from '@nestjs/testing';
import { NestarBathController } from './nestar-bath.controller';
import { NestarBathService } from './nestar-bath.service';

describe('NestarBathController', () => {
  let nestarBathController: NestarBathController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [NestarBathController],
      providers: [NestarBathService],
    }).compile();

    nestarBathController = app.get<NestarBathController>(NestarBathController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(nestarBathController.getHello()).toBe('Hello World!');
    });
  });
});
