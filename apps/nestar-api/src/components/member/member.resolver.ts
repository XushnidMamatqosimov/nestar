import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { UseGuards } from '@nestjs/common';
import { AgentsInquiry, LoginInput, MemberInput } from '../../libs/dto/member/memberInput.dto';
import { Member, Members } from '../../libs/dto/member/member';
import { AuthGuard } from '../auth/guards/auth.guard';
import { AuthMember } from '../auth/decorators/authMember.decorator';
import { ObjectId } from 'mongoose';
import { Roles } from '../auth/decorators/roles.decorator';
import { MemberType } from '../../libs/enums/member.enum';
import { RolesGuard } from '../auth/guards/roles.guard';
import { MemberUpdate } from '../../libs/dto/member/member..update';
import { shapeIntoMongoObjectId } from '../../libs/config';
import { WithoutGuard } from '../auth/guards/without.guard';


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
  @Query(() => String)
  public async checkAuth(@AuthMember("memberNick") memberNick: string): Promise<string> {
    console.log("MemberNick: ", memberNick);
    return `Hi  ${memberNick}`;
  }

  @UseGuards(WithoutGuard)
  @Query(() => Member)
  public async getMember(
    @Args("memberId") input: string,
    @AuthMember("_id") memberId: ObjectId
  ): Promise<Member> {
    console.log("Mutation: getMember");
    const targetId = shapeIntoMongoObjectId(input);
    return this.memberService.getMember(memberId, targetId);
  }

  @Roles(MemberType.USER, MemberType.AGENT)
  @UseGuards(RolesGuard)
  @Query(() => String)
  public async checkAuthRoles(@AuthMember() authMember: Member): Promise<string> {
    return `Hi ${authMember.memberNick}, you are ${authMember.memberType}, (memberId${authMember._id})`;
  }

  @UseGuards(AuthGuard)
  @Mutation(() => Member)
  public async updateMember(
    @Args("input") input: MemberUpdate,
    @AuthMember("_id") memberId: ObjectId
  ): Promise<Member> {
    console.log("BuUpdateMemberdan: ", memberId);
    console.log("Memberid: ", memberId);
    return this.memberService.updateMember(memberId, input);
  }

  @UseGuards(WithoutGuard)
  @Query(()=> Members)
  public async getAgents(@Args("input") input: AgentsInquiry, @AuthMember("_id") memberId: ObjectId):Promise<Members>{
    console.log("Query: getAgents");
    return this.memberService.getAgents(memberId, input);

  }

  /* Admin */
  @Roles(MemberType.ADMIN)
  @UseGuards(RolesGuard)
  @Query(() => String)
  public async getAllMembersByAdmin(@AuthMember() authMember: Member): Promise<string> {
    console.log("AuthMember.Type", authMember.memberType)
    return this.memberService.getAllMembersByAdmin();
  }


  @Roles(MemberType.ADMIN)
  @UseGuards(RolesGuard)
  @Mutation(() => String)
  public async updateMemberByAdmin(): Promise<string> {
    return this.memberService.updateMemberByAdmin();
  }
}
