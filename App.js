import mongoose from "mongoose";

const DB_URL = "mongodb://127.0.0.1:27017/octa";

mongoose.connect(DB_URL);
const conn = mongoose.connection;
conn.once('open', () => {
    console.log('successfully connected to database')
})
conn.on('error', (err) => {
    console.log(`failed to connect to database ${err.message}`);
})