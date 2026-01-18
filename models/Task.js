const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    details: {
        type: String,
        required: false,
    },
status: {
    type: String,
    enum: ['completed', 'not_completed'],
    default: 'pending'
},
dueDate: {
    type: Date,
    required: false,
}
}, {
user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
},
 timestamps: true });

const Task = mongoose.model('Task', taskSchema);
module.exports = Task