import  CredentialsProvider  from "next-auth/providers/credentials";
import NextAuth from "next-auth";
import { NextAuthOptions } from "next-auth";
import { User } from "@/models/userModel";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/dbConnect";

declare module "next-auth" {
    interface Session {
        user: {
            _id?: string;
            username?: string;
            name?: string | null;
            email?: string | null;
            image?: string | null;
        };
    }
    interface Jwt {
        _id?: string;
        email?: string;
        username?: string;
    }

    interface User {
        _id?: string;
        username?: string;
        email?: string;
        password?: string;
    }
}




const authOption:NextAuthOptions = {
    providers:[
        CredentialsProvider({
            name:"credintials",
            credentials:{
                email:{label:"email",type:"email",placeholder:"email"},
                password:{label:"password",type:"password",placeholder:"password"},
            },

            async authorize(credentials) {
                if(!credentials?.email || !credentials?.password){
                    return null;
                }

               try {

                 await connectDB();
                 const user = await User.findOne({email:credentials.email});
 
                 if(!user){
                     return null;
                 }
 
                 const isPasswordCorrect = await bcrypt.compare(credentials.password,user.password);
 
                 if(!isPasswordCorrect){
                     return null;
                 }
                 return user;
                  
               } catch (error) {
                console.log(error);
                console.log("server error in credintials" );
               }
                    
            }
        }),


    ],

    pages:{
        signIn:"/",
        
    },

 

    callbacks:{
        async jwt({token,user}){
            if(user){
               token._id = user?.id?.toString();
               token.username = user?.username;
            }
            console.log("jwt user",user);
            console.log("jwt token",token);

            return token;
        },

        async session({session,token}){
            if(session.user){
                session.user._id = token._id as string;
                session.user.username = token.username as string;
                
            }
            console.log("session session",session);
            console.log("session token",token);

            return session;
        }
    },


    session: {
        strategy: "jwt",
    },
    
    secret:process.env.NEXTAUTH_SECRET,

}



const handler = NextAuth(authOption);
export { handler as GET, handler as POST };