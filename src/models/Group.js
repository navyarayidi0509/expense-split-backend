import mongoose from 'mongoose';

const personSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true, trim: true },
});

const expenseSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true, trim: true },
  amount: { type: Number, required: true, min: 0 },
  paidBy: { type: String, required: true },
  splitAmong: [{ type: String }],
  category: { type: String, default: 'other' },
  currency: { type: String, default: 'USD' },
  createdAt: { type: String },
});

const paidSettlementSchema = new mongoose.Schema({
  id: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  amount: { type: Number, required: true },
  paid: { type: Boolean, default: true },
  paidAt: { type: String },
});

const groupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Group name is required'],
      trim: true,
    },
    people: [personSchema],
    expenses: [expenseSchema],
    paidSettlements: [paidSettlementSchema],
  },
  { timestamps: true }
);

export default mongoose.model('Group', groupSchema);