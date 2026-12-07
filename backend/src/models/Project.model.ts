import mongoose, { Document, PopulatedDoc, Schema, Types } from "mongoose";
import { ITask } from "./Task.model";

export interface IProject extends Document {
    name: string,
    description: string,
    client: string,
    date_end: string,
    tasks: PopulatedDoc<ITask & Document>[]
}

const ProjectSchema = new Schema({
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
    client: {
        type: String,
        required: true,
        trim: true
    },
    date_end: {
        type: Date,
        required: true,
        trim: true
    },
    tasks: [
        {
            type: Types.ObjectId,
            ref: 'Task'
        }
    ]
}, {
    timestamps: true
})

const Project = mongoose.model<IProject>('Project', ProjectSchema)
export default Project