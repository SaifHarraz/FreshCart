import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import FacebookProvider from "next-auth/providers/facebook";
import GoogleProvider from "next-auth/providers/google";
import { jwtDecode } from "jwt-decode";
export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "E-commerce",
            credentials: {
                email: { label: "user email", type: "email", placeholder: "example@gmail.com" },
                password: { label: "user password", type: "password", placeholder: "********" },
            },
           async authorize(credentials, req) {
                // Add logic here to look up the user from the credentials supplied 
                //call api signin 
                //fetch 
                // return 
                //success >> object >> user data
                // error >> null
                const response = await fetch(
                    "https://ecommerce.routemisr.com/api/v1/auth/signin", {
                    method: "POST",
                    body: JSON.stringify({email: credentials?.email, password: credentials?.password}),
                    headers: {
                        "Content-Type": "application/json",
                    },
                },

                );

                const data = await response.json();
                console.log("apiToken",data.token);
                const decodedToken= jwtDecode<{id:string}>(data.token)
                if (!response.ok) {
                    return null
                }
                return {      // this is the part that's encrypted by nextAuth can be accessed as user 
                //   but jwt callback function edits what's being encrypted so we edit the user to add what we need 
                // jwt callback function is not encrypting anything  
                             
                    id: decodedToken.id,
                    name: data.user.name,
                    email: data.user.email,
                    ApiToken:data.token
                }
            },
        }),
         FacebookProvider({
    clientId: process.env.FACEBOOK_CLIENT_ID!,
    clientSecret: process.env.FACEBOOK_CLIENT_SECRET!
  }),GoogleProvider({
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!
  })

    ],
   
    callbacks: {
       jwt({token,user}) {
        //This callback is called whenever a JSON Web Token is created (i.e. at sign in) 
        // or updated (i.e whenever a session is accessed in the client). Its content is forwarded to
        //  the session callback, where you can control what should be returned to the client.
        //  Anything else will be kept from your front-end.
           console.log("JWT params","JWT the token of next without adding the apiToken",{token,user});
           if (user) {
               token.ApiToken=user.ApiToken
               token.user={
                   id:user.id,
                   name:user.name,
                   email:user.email
               }
               console.log("after adding api token to nex token",token);
            }
           
           return token
       }, 
       session({token,session}) {
        // This callback is called whenever a session is checked. (Eg.: invoking the /api/session endpoint, using useSession or getSession)
        //  By default, only a subset (email, name, image) of the token is returned for increased security.
        //  If you want to make something available you added to the token through the jwt callback,
        //  you have to explicitly forward it here to make it available to the client.
        console.log("SESSION params",{token,session});
        if (token) {
            session.user=token.user
            
        }

        return session
       },
    },
    pages: {
        signIn: "/auth/login",
    },
    session: {
        maxAge: 60*60*24*7
    },
   
   
}