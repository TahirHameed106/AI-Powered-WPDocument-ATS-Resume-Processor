import mongoose, { Schema, Document } from 'mongoose';

export interface IUserPreferences extends Document {
  userId: string;
  fontFamily: string;
  fontSize: number;
  lineSpacing: number;
  marginTop: number;
  marginBottom: number;
  marginLeft: number;
  marginRight: number;
  primaryColor: string;
  secondaryColor: string;
}

const UserPreferencesSchema = new Schema<IUserPreferences>({
  userId: { type: String, required: true, unique: true, index: true },
  fontFamily: { type: String, default: 'Arial' },
  fontSize: { type: Number, default: 12 },
  lineSpacing: { type: Number, default: 1.5 },
  marginTop: { type: Number, default: 25 },
  marginBottom: { type: Number, default: 25 },
  marginLeft: { type: Number, default: 25 },
  marginRight: { type: Number, default: 25 },
  primaryColor: { type: String, default: '#1a1a2e' },
  secondaryColor: { type: String, default: '#4a9eff' },
}, { timestamps: true });

export const UserPreferencesModel = mongoose.models.UserPreferences ||
  mongoose.model<IUserPreferences>('UserPreferences', UserPreferencesSchema);

export interface IResume extends Document {
  userId: string;
  fileName: string;
  originalContent: string;
  optimizedData?: object;
  atsScore?: number;
  missingSkills?: string[];
  jobDescription?: string;
}

const ResumeSchema = new Schema<IResume>({
  userId: { type: String, required: true, index: true },
  fileName: { type: String, required: true },
  originalContent: { type: String, required: true },
  optimizedData: { type: Schema.Types.Mixed },
  atsScore: { type: Number },
  missingSkills: [{ type: String }],
  jobDescription: { type: String },
}, { timestamps: true });

export const ResumeModel = mongoose.models.Resume ||
  mongoose.model<IResume>('Resume', ResumeSchema);
