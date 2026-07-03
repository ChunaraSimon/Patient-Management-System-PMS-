const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
    name: String,
    age: Number,
    gender: String,
    disease: String,
    doctorassigned: String,
    admissionDate: Date
});
const Patient = mongoose.model('Patient', patientSchema);

module.exports = Patient;