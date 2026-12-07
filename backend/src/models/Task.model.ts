import mongoose, { Document, Schema, Types } from "mongoose";

export interface ITask extends Document {
    name: string,
    description: string,
    priority: string,
    status: string
    project: Types.ObjectId
}

const TaskSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    priority: {
        type: String,
        required: true,
        trim: true
    },
    status: {
        type: String,
        required: true,
        trim: true,
        default: 'pending'
    },
    project: {
        type: Types.ObjectId,
        ref: 'Project'
    },
}, {
    timestamps: true
})

const Task = mongoose.model<ITask>('Task', TaskSchema);
export default Task