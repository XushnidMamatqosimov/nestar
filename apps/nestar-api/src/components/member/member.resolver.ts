import { Args, Mutation, Query, Resolver } from '@nestjs/graphql';
import { MemberService } from './member.service';
import { InternalServerErrorException, UsePipes, ValidationPipe } from '@nestjs/common';
import { LoginInput, MemberInput } from '../../libs/dto/memberInput.dto';
import { Member } from '../../libs/dto/member';


@Resolver()
export class MemberResolver {
    constructor(private readonly memberService: MemberService) { }

    @Mutation(() => Member)
    @UsePipes(ValidationPipe)
    public async signUp(@Args("input") input: MemberInput): Promise<Member> {
        try {
            console.log("Mutation: signUp");
            console.log("Input: ", input);
            return this.memberService.signUp(input);
        } catch (err) {
            console.log("Error: SingUp: ", err);
            throw new InternalServerErrorException(err);
        }
    }

    @Mutation(() => Member)
    @UsePipes(ValidationPipe)
    public async login(@Args("input") input: LoginInput): Promise<Member> {
        try {
            console.log("Mutation: login");
            return this.memberService.login();
        } catch (err) {
            console.log("Error: Login: ", err);
            throw new InternalServerErrorException(err);
        }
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
}
