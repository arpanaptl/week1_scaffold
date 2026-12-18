import mongoose from 'mongoose';
const schema = new mongoose.Schema({ userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true}, items:[{productId:{type:mongoose.Schema.Types.ObjectId,ref:'Product'},quantity:{type:Number,min:1,required:true},unitPrice:{type:Number,min:0,required:true}}], total:{type:Number,min:0,required:true}, status:{type:String,enum:['pending','paid','shipped','cancelled'],default:'pending'} },{timestamps:true,collection:'shared_orders'});
export default mongoose.model('Order',schema);
