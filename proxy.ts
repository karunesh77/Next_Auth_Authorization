import { getToken } from 'next-auth/jwt';
import { NextResponse, NextRequest } from 'next/server'



export async function proxy(request: NextRequest) {


  // getToken from incoming request
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET
  }) 

  //mathing path
  if(request.nextUrl.pathname.startsWith('/dashboard')){

    // if no token then return to login page
    if(!token){
      console.log("please authorize first then access the dashboard");
      
      return NextResponse.redirect(new URL('/', request.url))
    }
  }
  
  

  console.log(request.url);  //http://localhost:3000/dashboard

  return NextResponse.next();



}
 
export const config = {
  matcher:[
    '/dashboard'
  ]
}