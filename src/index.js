
const express=require('express');
const dotenv=require('dotenv');
const cors=require('cors');
const connectionDb=require('./db/connection.');
const indexRoute=require('./routes/index')

dotenv.config({
  path: '.env'
});
const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());


app.use("/api", indexRoute);

// Connect DB & Start Server
connectionDb();
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
