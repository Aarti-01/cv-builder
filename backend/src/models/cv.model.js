import mongoose from "mongoose";

const cvSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    layoutKey: { type: String },

    basicDetails: {
      name: String,
      title: String,
      email: String,
      phone: String,
      summary: String
    },

    education: [
      {
        degree: String,
        institute: String,
        percentage: String
      }
    ],

    experience: [
      {
        company: String,
        position: String,
        from: String,
        to: String
      }
    ],

    projects: [
      {
        title: String,
        description: String
      }
    ],

    skills: [
      {
        name: String,
        level: Number
      }
    ],

    socialProfiles: [
      {
        platform: String,
        link: String
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("CV", cvSchema);
