const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status: {
      type: String,
      enum: ['todo', 'in-progress', 'done'],
      default: 'todo',
    },
    dueDate: { type: Date },
    owner: { type: String, default: 'admin' }, // ties tasks to the dummy-auth user
  },
  { timestamps: true }
);

module.exports = mongoose.model('Task', taskSchema);
