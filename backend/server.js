const express = require('express');
const cors = require('cors');
const app = express();

<<<<<<< HEAD
=======
require("./config/db");
const challanRoutes = require("./routes/challanRoutes");
const driverRoutes = require("./routes/driverRoutes");
const violationRoutes = require("./routes/violationRoutes");
const vehicleRoutes = require("./routes/vehicleRoutes");

>>>>>>> 7405b1e (Integrate all module branches into one unified project)
app.use(cors());
app.use(express.json());

<<<<<<< HEAD
// Import routes
const violationRoutes = require('./routes/violationRoutes');
=======
app.use("/api/challan", challanRoutes);
app.use("/api/drivers", driverRoutes);
app.use("/api/violations", violationRoutes);
app.use("/api/vehicles", vehicleRoutes);
>>>>>>> 7405b1e (Integrate all module branches into one unified project)

// Use routes
app.use('/violations', violationRoutes);

app.get('/', (req, res) => {
  res.send('Traffic Management Backend Running');
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});