import { Injectable } from '@nestjs/common';

@Injectable()
export class MemberService {

    public async signUp(): Promise<string>{
        return 'Sign up successful';
    }

    public async login(): Promise<string>{
        return 'Login successful';
    }

    public async updateMember(): Promise<string>{
        return 'UpdateMember successful';
    }

    public async getMember(): Promise<string>{
        return 'GetMember successful';
    }

}
