import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Member } from '../../libs/dto/member';
import { MemberInput } from '../../libs/dto/memberInput.dto';

@Injectable()
export class MemberService {
    constructor(@InjectModel("Member") private readonly memberModel: Model<Member>) { }

    public async signUp(input: MemberInput): Promise<Member> {
        try {
            const result = await this.memberModel.create(input);
            // TODO: Authentication Via Token
            return result;
        } catch (err) {
            console.log("Error, signUp ServiceModule: ", err);
            throw new BadRequestException(err);
        }
    }

    public async login(): Promise<Member> {
        //const result = await this.memberModel.create(input);
        return;
    }

    public async updateMember(): Promise<string> {
        return 'UpdateMember successful';
    }

    public async getMember(): Promise<string> {
        return 'GetMember successful';
    }

}
