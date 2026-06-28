import mongoose, { Schema, Document } from "mongoose";

export interface IProjectResource {
  type: "image" | "video";
  src: string;
  publicId?: string;
  title: string;
  category: string;
}

export interface IProject extends Document {
  title: string;
  description: string;
  siteLocation: string;
  coverImage: { url: string; publicId?: string };
  category: string;
  year?: string;
  resources: IProjectResource[];
  published: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

const ProjectResourceSchema = new Schema<IProjectResource>(
  {
    type:     { type: String, enum: ["image", "video"], required: true },
    src:      { type: String, required: true },
    publicId: { type: String },
    title:    { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const ProjectSchema = new Schema<IProject>(
  {
    title:        { type: String, required: true, trim: true, maxlength: 150 },
    description:  { type: String, trim: true, default: "" },
    siteLocation: { type: String, required: true, trim: true },
    coverImage: {
      url:      { type: String, required: true },
      publicId: { type: String },
    },
    category:  { type: String, required: true, trim: true },
    year:      { type: String, trim: true },
    resources: { type: [ProjectResourceSchema], default: [] },
    published: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
);

ProjectSchema.index({ published: 1, sortOrder: 1 });

if (process.env.NODE_ENV === "development") {
  delete (mongoose.models as Record<string, unknown>).Project;
}

export const Project =
  (mongoose.models.Project as mongoose.Model<IProject>) ||
  mongoose.model<IProject>("Project", ProjectSchema);
