const express = require("express");
const app = express();

require('dotenv').config();

const PORT = process.env.PORT || 4000;

app.use(express.json());
require("./config/database").connectDB();



// route import  AND MOUNTING";
const user= require("./routes/user");
app.use("/api/v1", user);

// activate 

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
