const db = require("../config/db");

const addOfficer = (officer, callback) => {
  const sql =
    "INSERT INTO officer (name, badge_number, station, phone) VALUES (?, ?, ?, ?)";
  db.query(
    sql,
    [officer.name, officer.badge_number, officer.station, officer.phone],
    callback,
  );
};

const getOfficers = (callback) => {
  const sql =
    "SELECT officer_id, name, badge_number, station, phone FROM officer ORDER BY officer_id DESC";
  db.query(sql, callback);
};

module.exports = { addOfficer, getOfficers };
