const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());
app.use('/api', require('./routes/route'));
require('./configration/Database');
let Patient = require('./models/Patientmodel');

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});