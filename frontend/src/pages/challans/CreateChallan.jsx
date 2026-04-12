import { useEffect, useState } from "react";
import { addChallan } from "../../services/challanService";
import { getVehicles } from "../../services/vehicleService";
import { getViolations } from "../../services/violationService";
import { getOfficers } from "../../services/officerService";

function CreateChallan({ onCreated }) {
  const [form, setForm] = useState({
    vehicle_id: "",
    violation_id: "",
    officer_id: "",
    status: "Pending",
  });
  const [vehicles, setVehicles] = useState([]);
  const [violations, setViolations] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOptions = async () => {
      try {
        const [vehicleResponse, violationResponse, officerResponse] =
          await Promise.all([getVehicles(), getViolations(), getOfficers()]);

        setVehicles(vehicleResponse.data);
        setViolations(violationResponse.data);
        setOfficers(officerResponse.data);
      } catch {
        setVehicles([]);
        setViolations([]);
        setOfficers([]);
      }
    };

    loadOptions();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await addChallan({
        vehicle_id: Number(form.vehicle_id),
        violation_id: Number(form.violation_id),
        officer_id: Number(form.officer_id),
        status: form.status,
      });

      setForm({
        vehicle_id: "",
        violation_id: "",
        officer_id: "",
        status: "Pending",
      });

      if (onCreated) onCreated();
    } catch (requestError) {
      setError(
        requestError.response?.data?.error ||
          requestError.response?.data?.message ||
          "Could not create challan.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="driver-form">
      <div className="field">
        <label htmlFor="vehicle_id">Vehicle</label>
        <select
          id="vehicle_id"
          value={form.vehicle_id}
          onChange={(e) => setForm({ ...form, vehicle_id: e.target.value })}
          required
        >
          <option value="">Select vehicle</option>
          {vehicles.map((vehicle) => (
            <option key={vehicle.vehicle_id} value={vehicle.vehicle_id}>
              {vehicle.vehicle_number} - {vehicle.owner_name}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="violation_id">Violation</label>
        <select
          id="violation_id"
          value={form.violation_id}
          onChange={(e) => setForm({ ...form, violation_id: e.target.value })}
          required
        >
          <option value="">Select violation</option>
          {violations.map((violation) => (
            <option key={violation.violation_id} value={violation.violation_id}>
              {violation.violation_type} - Rs {violation.fine_amount}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="officer_id">Officer</label>
        <select
          id="officer_id"
          value={form.officer_id}
          onChange={(e) => setForm({ ...form, officer_id: e.target.value })}
          required
        >
          <option value="">Select officer</option>
          {officers.map((officer) => (
            <option key={officer.officer_id} value={officer.officer_id}>
              {officer.officer_id} - {officer.name}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="status">Status</label>
        <select
          id="status"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="Pending">Pending</option>
          <option value="Paid">Paid</option>
        </select>
      </div>

      <button className="submit-btn" type="submit">
        Create Challan
      </button>

      {vehicles.length === 0 ? (
        <p className="feedback error">
          Add a vehicle first so you can create challans.
        </p>
      ) : null}
      {violations.length === 0 ? (
        <p className="feedback error">
          Add a violation first so you can create challans.
        </p>
      ) : null}
      {officers.length === 0 ? (
        <p className="feedback error">
          Add an officer first so you can create challans.
        </p>
      ) : null}
      {error ? <p className="feedback error">{error}</p> : null}
    </form>
  );
}

export default CreateChallan;
