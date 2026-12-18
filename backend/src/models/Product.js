import mongoose from 'mongoose';
const schema = new mongoose.Schema({ name: {type:String,required:true,trim:true}, description:String, price:{type:Number,required:true,min:0}, sku:{type:String,unique:true,sparse:true}, active:{type:Boolean,default:true} },{timestamps:true,collection:'shared_products'});
export default mongoose.model('Product',schema);
