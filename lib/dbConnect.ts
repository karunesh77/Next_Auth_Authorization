import mongoose from "mongoose";


async function connectDB(){
    try {
        
        if(mongoose.connection.readyState === 1){
            console.log("mongodb is already connected")
            return
        }

       const res = await mongoose.connect(process.env.MONGODB_URI!)
       console.log(res)
        console.log("mongodb is connected")


    } catch (error) {
        console.log("mongodb connection error")
    }
}



async function disconnectDB(){
   await mongoose.disconnect()
}


export  {connectDB, disconnectDB}