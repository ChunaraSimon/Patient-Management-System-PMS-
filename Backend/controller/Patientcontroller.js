const Patient = require('../models/Patientmodel');

let createPatient = async (req, res) => {

    const patient = new Patient({
        name: req.body.name,
        age: req.body.age,
        gender: req.body.gender,
        disease: req.body.disease,
        doctorassigned: req.body.doctorassigned,
        admissionDate: req.body.admissionDate
    });
    await patient.save();
    if (patient) {
        res.status(200).send("Patient added successfully");
    }else {
        res.status(400).send("Error adding patient");
    }
};

let getAllPatients = async (req, res) => {
    const patients = await Patient.find();
    if (patients) {
        res.status(200).send(patients);
    }else {
        res.status(400).send("Error fetching patients");
    }
};

let getPatientById = async (req, res) => {
    const patient = await Patient.findById(req.params.id);  
    if (patient) {
        res.status(200).send(patient);
    }else {
        res.status(400).send("Error fetching patient");
    }
};

let updatePatient = async (req, res) => {
    const patient = await Patient.findById(req.params.id);
    if (patient) {
        patient.name = req.body.name;
        patient.age = req.body.age;
        patient.gender = req.body.gender;
        patient.disease = req.body.disease;
        patient.doctorassigned = req.body.doctorassigned;
        patient.admissionDate = req.body.admissionDate;
        await patient.save();
        res.status(200).send("Patient updated successfully");
    }else {
        res.status(400).send("Error updating patient");
    }
};

let deletePatient = async (req, res) => {
    const patient = await Patient.findByIdAndDelete(req.params.id);
    if (patient) {
        res.status(200).send("Patient deleted successfully");
    }else {
        res.status(400).send("Error deleting patient");
    }
};

module.exports = { createPatient, getAllPatients, getPatientById, updatePatient, deletePatient };