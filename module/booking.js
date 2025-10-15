 const mongoose = require("mongoose");
 const Schema = mongoose.Schema;

 const bookingSchema = new Schema(
    {
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "course", // course collection reference
            required: true,
        },
          user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "user", // course collection reference
            required: true,
        },
        date: {
            type: Date,
            default: Date.now,
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "cancelled"],
            default: "confirmed",
        },
        price: {
            type: Number,
            required: true,
        },
    },
    
    { timestamps: true }
 );

 module.exports = mongoose.model("Booking", bookingSchema);