import { useState } from "react";
import { addOfficer } from "../../services/officerService";

const initialForm = {
  name: "",
  badge_number: "",
  station: "",
  phone: "",
};

function AddOfficer({ onAdded }) {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");
    setError("");

    try {
      await addOfficer(form);
      setForm(initialForm);
      setMessage("Officer added successfully.");

      if (onAdded) {
        await onAdded();
      }
    } catch (requestError) {
      setError(
        requestError.response?.data?.message || "Could not add the officer.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="module-card">
      <h2>Add Officer</h2>
      <form onSubmit={handleSubmit} className="driver-form">
        <div className="field">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="badge_number">Badge Number</label>
          <input
            id="badge_number"
            name="badge_number"
            value={form.badge_number}
            onChange={handleChange}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="station">Station</label>
          <input
            id="station"
            name="station"
            value={form.station}
            onChange={handleChange}
          />
        </div>

        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
        </div>

        <button className="submit-btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Add Officer"}
        </button>

        {message ? <p className="feedback success">{message}</p> : null}
        {error ? <p className="feedback error">{error}</p> : null}
      </form>
    </div>
  );
}

export default AddOfficer;
