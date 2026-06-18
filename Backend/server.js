
import { connectDB } from "./db/db.js";
import app from "./app.js";
import {errorMiddleware} from "./middlewares/error.js";


app.use(errorMiddleware);




/* DATABASE CONNECTION */


connectDB();


/* SERVER START */

const PORT = process.env.PORT;


const server = app.listen(PORT,()=>{
    console.log("Server is running on port:3000");
})

/* ERROR HANDLED */

process.on("unhandledRejection",(err)=>{
    console.error(`Unhandled Rejection: ${err.message}`);
    server.close(()=>process.exit(1) );
});
process.on("uncaughtException",(err)=>{
    console.error(`Uncaught Exception: ${err.message}`);
    process.exit(1);
});

export default server;