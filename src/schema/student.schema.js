import { model, Schema, Types } from 'mongoose';

const studentSchema = new Schema({
    id: { type: Types.ObjectId, },
    name: { type: String },
    age: { type: Number },
    phoneNumber: { type: String, unique: true, nullable: true },
    address: { type: String, nullable: true},
    subjects: { type: [String] },
    gpa: { type: Number },
});

export default model('Student', studentSchema);