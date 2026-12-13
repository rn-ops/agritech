import mongoose from "mongoose";

const farmSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    farmName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    size: {
      type: Number,
      required: true,
      min: 0,
    },
    sizeUnit: {
      type: String,
      enum: ["acres", "hectares"],
      default: "acres",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Farm", farmSchema);
