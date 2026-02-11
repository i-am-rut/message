import mongoose from "mongoose";

type connectionObject = {
    isConnected?: number
}

const connection: connectionObject = {}

export default async function dbConnect(): Promise<void> {
    if(connection.isConnected) {
        console.log("Already connected to the database")
        return
    }

    try {
        const db = await mongoose.connect(process.env.MONGO_URI || '')
        // remove log letter
        console.log(db)

        connection.isConnected = db.connections[0].readyState

        console.log("Database connected successfully")
        
    } catch (error) {
        console.log("Failed to connect to database", error)
        process.exit(1)
    }
    
}