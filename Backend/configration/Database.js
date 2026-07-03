const mongoose = require('mongoose');

mongoose.connect("mongodb://localhost:27017/pms").then(() => {
    console.log('Connected to MongoDB');
});