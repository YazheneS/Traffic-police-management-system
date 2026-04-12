import { useEffect, useState } from "react";
import { getOfficers } from "../../services/officerService";
import AddOfficer from "./AddOfficer";
import OfficerList from "./OfficerList";

function Officers() {
  const [officers, setOfficers] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0);
  const [error, setError] = useState("");

  const loadOfficers = async () => {
    try {
      const response = await getOfficers();
      setOfficers(response.data);
      setError("");
    } catch {
      setError("Unable to load officers. Check whether the backend is running.");
    }
  };

  useEffect(() => {
    loadOfficers();
  }, [refreshKey]);

  return (
    <section className="module-card">
      <h2>Officer Management</h2>
      <AddOfficer onAdded={() => setRefreshKey((prev) => prev + 1)} />
      {error ? <p className="panel-error">{error}</p> : null}
      <OfficerList officers={officers} />
    </section>
  );
}

export default Officers;