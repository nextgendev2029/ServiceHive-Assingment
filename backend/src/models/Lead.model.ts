import { Schema, model } from 'mongoose';
import { LEAD_STATUS_LIST, LEAD_STATUS, LEAD_SOURCE_LIST } from '../constants/lead';
import { ILeadDocument, ILeadModel } from '../types/common';

const leadSchema = new Schema<ILeadDocument, ILeadModel>(
  {
    name: {
      type: String,
      required: [true, 'Lead name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Lead email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address'],
    },
    status: {
      type: String,
      enum: {
        values: LEAD_STATUS_LIST,
        message: '{VALUE} is not a valid lead status',
      },
      default: LEAD_STATUS.NEW,
      index: true,
    },
    source: {
      type: String,
      enum: {
        values: LEAD_SOURCE_LIST,
        message: '{VALUE} is not a valid lead source',
      },
      required: [true, 'Lead source is required'],
      index: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Lead owner is required'],
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Compound and single-field index optimization for listings
leadSchema.index({ createdAt: -1 });
leadSchema.index({ status: 1, source: 1 });
leadSchema.index({ name: 'text', email: 'text' }); // Text index for fast exact/wildcard matching if needed

export const Lead = model<ILeadDocument, ILeadModel>('Lead', leadSchema);
