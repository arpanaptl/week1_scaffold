import mongoose from 'mongoose';
const schema = new mongoose.Schema({ productId:{type:mongoose.Schema.Types.ObjectId,ref:'Product',required:true,unique:true}, quantity:{type:Number,default:0,min:0}, lowStockThreshold:{type:Number,default:5,min:0} },{timestamps:true,collection:'shared_inventory'});
export default mongoose.model('Inventory',schema);
