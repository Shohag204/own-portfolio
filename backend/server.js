import app from "./app.js";
import { dbConnection } from "./src/config/dbConnection.js";
const port = process.env.PORT;

app.listen(port, ()=> {
    dbConnection()
    console.log(`Server is running at http://localhost:${port}`)
})