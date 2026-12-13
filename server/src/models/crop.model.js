import mongoose from "mongoose";

const cropSchema = new mongoose.Schema(
  {
    farm: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Farm",
      required: true,
      index: true,
    },
    cropName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    cropType: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },
    sowingDate: Date,
    expectedHarvestDate: Date,
    status: {
      type: String,
      enum: ["planned", "growing", "harvested"],
      default: "planned",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Crop", cropSchema);
