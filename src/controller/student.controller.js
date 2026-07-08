import Student from '../schema/student.schema.js';

export async function createStudent (req, res) {
    const {phoneNumber} = req.body;
    const existPhoneNumber = await Student.findOne({phoneNumber});

    if (existPhoneNumber) {
        return res.status(409).json({
            message: 'Phone number already exists'
        });
    }
    const student = await Student.create(req.body);
    return res.status(201).json(student);
};

export async function findAll (req, res) {
    const students = await Student.find();
    return students ? res.status(200).json(students) : res.status(404).json({
        message: "Students don't exist yet"
    });
}

export async function findById (req, res) {
    const student = await Student.findById(req.params.id);

    if(!student) {
        return res.status(404).json({
            message: 'Student no found'
        });
    }
    return res.status(200).json(student);
}

export async function update (req, res) {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    return res.status(200).json(student);
}

export async function remove (req, res) {
    await Student.findByIdAndDelete(req.params.id);
    return res.status(200).json({
        message: 'User deleted'
    });
}