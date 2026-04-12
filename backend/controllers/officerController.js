const officerModel = require("../models/officerModel");

exports.createOfficer = (req, res) => {
  const { name, badge_number, station, phone } = req.body;

  if (!name || !badge_number) {
    return res
      .status(400)
      .json({ message: "name and badge_number are required" });
  }

  officerModel.addOfficer(
    { name, badge_number, station: station || null, phone: phone || null },
    (err, result) => {
      if (err) {
        if (err.code === "ER_DUP_ENTRY") {
          return res
            .status(409)
            .json({ message: "Badge number already exists" });
        }

        return res.status(500).json({ message: "Error adding officer" });
      }

      return res
        .status(201)
        .json({ message: "Officer added successfully", id: result.insertId });
    },
  );
};

exports.getOfficers = (_req, res) => {
  officerModel.getOfficers((err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching officers" });
    }

    return res.json(result);
  });
};
