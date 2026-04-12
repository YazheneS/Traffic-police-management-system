import { useEffect, useState } from "react";
import { addPayment, getPayments } from "../../services/paymentService";
import { getChallans } from "../../services/challanService";
import Table from "../../components/Table";

const columns = [
  { key: "payment_id", label: "Payment ID" },
  { key: "challan_id", label: "Challan ID" },
  { key: "amount", label: "Amount" },
  { key: "payment_method", label: "Method" },
  { key: "status", label: "Challan Status" },
];

function PaymentPage() {
  const [rows, setRows] = useState([]);
  const [challans, setChallans] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    challan_id: "",
    amount: "",
    payment_method: "Cash",
  });

  const loadPayments = async () => {
    const response = await getPayments();
    setRows(response.data);
  };

  const loadChallans = async () => {
    const response = await getChallans();
    setChallans(response.data);
  };

  useEffect(() => {
    const loadData = async () => {
      try {
        await Promise.all([loadPayments(), loadChallans()]);
        setError("");
      } catch {
        setError(
          "Unable to load payment options. Check whether the backend is running.",
        );
      }
    };

    loadData();
  }, []);

  const handleChallanChange = (e) => {
    const challanId = e.target.value;
    const selectedChallan = challans.find(
      (challan) => String(challan.challan_id) === challanId,
    );

    setForm({
      ...form,
      challan_id: challanId,
      amount: selectedChallan ? String(selectedChallan.fine_amount ?? "") : "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await addPayment({
        ...form,
        challan_id: Number(form.challan_id),
        amount: Number(form.amount),
      });
      setForm({ challan_id: "", amount: "", payment_method: "Cash" });
      await Promise.all([loadPayments(), loadChallans()]);
    } catch (requestError) {
      setError(
        requestError.response?.data?.error ||
          requestError.response?.data?.message ||
          "Could not record payment.",
      );
    }
  };

  return (
    <section className="module-card">
      <h2>Payment Management</h2>
      <form onSubmit={handleSubmit} className="driver-form">
        <div className="field">
          <label htmlFor="challan_id">Challan ID</label>
          <select
            id="challan_id"
            value={form.challan_id}
            onChange={handleChallanChange}
            required
          >
            <option value="">Select challan</option>
            {challans.map((challan) => (
              <option key={challan.challan_id} value={challan.challan_id}>
                {challan.challan_id} - {challan.vehicle_number || "Vehicle"} -{" "}
                {challan.violation_type || "Violation"}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="payment_method">Payment Method</label>
          <select
            id="payment_method"
            value={form.payment_method}
            onChange={(e) =>
              setForm({ ...form, payment_method: e.target.value })
            }
          >
            <option value="Cash">Cash</option>
            <option value="UPI">UPI</option>
            <option value="Card">Card</option>
          </select>
        </div>
        <button className="submit-btn" type="submit">
          Record Payment
        </button>
        {error ? <p className="feedback error">{error}</p> : null}
      </form>
      <Table
        columns={columns}
        rows={rows}
        emptyMessage="No payments available."
      />
    </section>
  );
}

export default PaymentPage;
