import { Schema, model, type InferSchemaType } from 'mongoose';

const studentSchema = new Schema(
  {
    studentNo: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    gender: {
      type: String,
      enum: ['male', 'female', 'other'],
      required: true
    },
    age: {
      type: Number,
      required: true,
      min: 1,
      max: 120
    },
    major: {
      type: String,
      required: true,
      trim: true
    },
    className: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    phone: {
      type: String,
      trim: true,
      default: ''
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'graduated', 'suspended'],
      default: 'active'
    },
    enrollmentDate: {
      type: Date,
      required: true
    }
  },
  {
    timestamps: true
  }
);

studentSchema.index({ name: 'text', studentNo: 'text', major: 'text', email: 'text', phone: 'text' });

export type StudentDocument = InferSchemaType<typeof studentSchema>;
export const Student = model('Student', studentSchema);
