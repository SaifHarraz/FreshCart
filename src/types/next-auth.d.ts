import NextAuth from "next-auth"
import { JWT } from "next-auth/jwt"

declare module "next-auth" {
    /**
     * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
     */
    interface Session {
        user: {
            id:string ,
            name: string,
            email: string,
            phone?: string,
        }
    }
    interface User { 
            id:string ,
            name: string,
            email: string,
            ApiToken: string,
            phone?: string,
            rememberMe?:boolean
    }

}

declare module "next-auth/jwt" {
    /** Returned by the `jwt` callback and `getToken`, when using JWT sessions */
    interface JWT {
     user: {
            id:string ,
            name: string,
            email: string,
            phone?: string,
        },
    ApiToken?: string    
    }
}
