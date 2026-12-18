import mongoose from 'mongoose';

export const SYLLABUS = ['State', 'CBSE', 'ICSE'];
export const CLASS_LEVELS = [
  'UKG to 4th Std',
  '5th to 7th Std',
  '8th or 9th Std',
  '10th Std',
  '1st PUC',
  '2nd PUC',
];
export const STATUSES = ['new', 'contacted', 'joined'];

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: {
      type: String,
      required: true,
      trim: true,
      match: [/^[6-9]\d{9}$/, 'Enter a valid 10 digit mobile number'],
    },
    syllabus: { type: String, enum: SYLLABUS, required: true },
    classLevel: { type: String, enum: CLASS_LEVELS, required: true },
    message: { type: String, trim: true, maxlength: 1000, default: '' },
    status: { type: String, enum: STATUSES, default: 'new' },
  },
  { timestamps: true }
);

export default mongoose.model('Enquiry', enquirySchema);
