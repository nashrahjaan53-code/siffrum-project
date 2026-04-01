import { useEffect, useState } from "react";
import axios from "axios";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch bookings
  const fetchBookings = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/admin/bookings"
      );

      // 🔥 IMPORTANT FIX
      setBookings(res.data.bookings || []);
    } catch (error) {
      console.error("❌ Failed to fetch bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // ✅ Update booking status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(
        `http://localhost:5000/api/admin/bookings/${id}/status`,
        { status }
      );
      fetchBookings();
    } catch (error) {
      console.error("❌ Failed to update status:", error);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Bookings</h1>
        <p className="text-slate-400">
          Manage and approve client bookings
        </p>
      </div>

      {/* Card */}
      <div className="rounded-xl border border-slate-800 bg-slate-900/40 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-800 text-slate-300">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {/* Loading */}
              {loading && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-4 py-6 text-center text-slate-400"
                  >
                    Loading bookings...
                  </td>
                </tr>
              )}

              {/* No bookings */}
              {!loading && bookings.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-4 py-6 text-center text-slate-400"
                  >
                    No bookings found
                  </td>
                </tr>
              )}

              {/* Bookings */}
              {!loading &&
                bookings.map((b) => (
                  <tr
                    key={b._id}
                    className="border-b border-slate-800 hover:bg-slate-800/40 transition"
                  >
                    <td className="px-4 py-3 text-slate-200">
                      {b.name}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {b.email}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {b.date}
                    </td>
                    <td className="px-4 py-3 text-slate-300">
                      {b.time}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium ${
                          b.status === "approved"
                            ? "bg-green-500/20 text-green-400"
                            : b.status === "rejected"
                            ? "bg-red-500/20 text-red-400"
                            : "bg-yellow-500/20 text-yellow-400"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 flex gap-2">
                      <button
                        disabled={b.status === "approved"}
                        onClick={() =>
                          updateStatus(b._id, "approved")
                        }
                        className="rounded-md bg-green-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-green-500 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Approve
                      </button>

                      <button
                        disabled={b.status === "rejected"}
                        onClick={() =>
                          updateStatus(b._id, "rejected")
                        }
                        className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-500 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Reject
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminBookings;
