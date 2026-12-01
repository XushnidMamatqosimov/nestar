import {Query, Resolver } from "@nestjs/graphql"

export class AppResolver {
    @Query(()=> String)
    public sayHello(): string{
        return "GraphQL API Server";
    }
}