import { Args, Mutation, Resolver } from '@nestjs/graphql';
import { PropertyService } from './property.service';
import { Roles } from '../auth/decorators/roles.decorator';
import { UseGuards } from '@nestjs/common';
import { Property } from '../../libs/dto/property/property';
import { RolesGuard } from '../auth/guards/roles.guard';
import { MemberType } from '../../libs/enums/member.enum';
import { PropertyInput } from '../../libs/dto/property/propertyInput';
import { AuthMember } from '../auth/decorators/authMember.decorator';
import { ObjectId } from 'mongoose';

@Resolver()
export class PropertyResolver {
  constructor(private readonly propertyService: PropertyService) { }

  @Roles(MemberType.AGENT)
  @UseGuards(RolesGuard)
  @Mutation(() => Property)
  public async createProperty(
    @Args("input") input: PropertyInput,
    @AuthMember("_id") memberId: ObjectId,
  ): Promise<Property> {
    console.log("Mutation, createProperty method on resolver")
    input.memberId = memberId;
    return this.propertyService.createProperty(input);
  }

}

