import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
    title:String,
    author:String,
    price:Number,
    category:String,
    pages:Number
});

export default mongoose.model("Book",bookSchema);