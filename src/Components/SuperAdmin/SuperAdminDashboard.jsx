import { useState, useEffect } from "react";
import ApiService from "../../Service/ApiService";

export default function SuperAdminDashboard() {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTrains();
  }, []);

  const fetchTrains = async () => {
    try {
      const res = await ApiService.getAllTrains();
      setTrains(res.data || []);
    } catch (err) {
      console.error("Error fetching trains", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this train?")) return;
    try {
      await ApiService.cancelTrain(id);
      fetchTrains();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdateFare = async (id) => {
    const newFare = prompt("Enter new fare:");
    if (!newFare) return;
    try {
      await ApiService.updateFare(id, newFare);
      fetchTrains();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddTrain = async () => {
    const name = prompt("Train Name:");
    const from = prompt("From Station:");
    const to = prompt("To Station:");
    const fare = prompt("Fare:");
    if (!name || !from || !to || !fare) return;
    try {
      await ApiService.addTrain({ name, from, to, fare });
      fetchTrains();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6 mt-20">
      <h1 className="text-2xl font-bold mb-6">Super Admin Dashboard</h1>

      {/* Add Train */}
      <button
        onClick={handleAddTrain}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Add Train
      </button>

      {/* Train List */}
      {loading ? (
        <p>Loading trains...</p>
      ) : trains.length === 0 ? (
        <p>No trains found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 shadow-md">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-2 border">ID</th>
                <th className="px-4 py-2 border">Name</th>
                <th className="px-4 py-2 border">From</th>
                <th className="px-4 py-2 border">To</th>
                <th className="px-4 py-2 border">Fare</th>
                <th className="px-4 py-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {trains.map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-2 border">{t.id}</td>
                  <td className="px-4 py-2 border">{t.name}</td>
                  <td className="px-4 py-2 border">{t.from}</td>
                  <td className="px-4 py-2 border">{t.to}</td>
                  <td className="px-4 py-2 border">₹{t.fare}</td>
                  <td className="px-4 py-2 border space-x-2">
                    <button
                      onClick={() => handleUpdateFare(t.id)}
                      className="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                    >
                      Update Fare
                    </button>
                    <button
                      onClick={() => handleCancel(t.id)}
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}