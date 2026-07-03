const express = require('express');
const router = express.Router();
const { createPatient, getAllPatients, getPatientById,updatePatient, deletePatient } = require('../controller/Patientcontroller');

router.post('/patients', createPatient);
router.get('/patients', getAllPatients);
router.get('/patients/:id', getPatientById);
router.put('/patients/:id', updatePatient);
router.delete('/patients/:id', deletePatient);

module.exports = router;