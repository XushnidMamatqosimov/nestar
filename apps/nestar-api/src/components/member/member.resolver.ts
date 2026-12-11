import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import {  UseGuards } from '@nestjs/common';
import { LoginInput, MemberInput } from '../../libs/dto/memberInput.dto';
import { Member } from '../../libs/dto/member';
import { AuthGuard } from '../auth/guards/auth.guard';
import { AuthMember } from '../auth/decorators/authMember.decorator';
import { ObjectId } from 'mongoose';


@Resolver()
export class MemberResolver {
  constructor(private readonly memberService: MemberService) { }

  @Mutation(() => Member)
  public async signUp(@Args("input") input: MemberInput): Promise<Member> {
    return this.memberService.signUp(input);
  }

  @Mutation(() => Member)
  public async login(@Args("input") input: LoginInput): Promise<Member> {
   return this.memberService.login(input);
  }

  @UseGuards(AuthGuard)
  @Mutation(() => String)
  public async updateMember(@AuthMember("_id") memberId: ObjectId): Promise<string> {
    console.log("BuUpdateMemberdan: ", memberId);
    return this.memberService.updateMember();
  }

  @UseGuards(AuthGuard)
  @Query(() => String)
  public async checkAuth(@AuthMember("memberNick") memberNick: string): Promise<string> {
    console.log("MemberNick: ", memberNick);
    return `Hi  ${memberNick}`;
  }

  @Query(() => String)
  public async getMember(): Promise<string> {
    console.log("Mutation: getMember");
    return this.memberService.getMember();
  }

  /* Admin */

  @Query(()=> String)
  public async getAllMembersByAdmin(): Promise<string>{
    return this.memberService.getAllMembersByAdmin();
  }

  @Mutation(()=> String)
  public async updateMemberByAdmin(): Promise<string>{
    return this.memberService.updateMemberByAdmin();
  }
}
