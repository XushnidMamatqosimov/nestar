import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { InternalServerErrorException, UsePipes, ValidationPipe } from '@nestjs/common';
import { LoginInput, MemberInput } from '../../libs/dto/memberInput.dto';
import { Member } from '../../libs/dto/member';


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

  
  @Mutation(() => String)
  public async updateMember(): Promise<string> {
    console.log("Mutation: UpdateMember");
    return this.memberService.updateMember();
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
