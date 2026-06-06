import { useState, useEffect } from "react";
import API from "../services/api";

function LeadForm({
  fetchLeads,
  editingLead,
  setEditingLead,
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    status: "New",
    notes: "",
  });

  useEffect(() => {
    if (editingLead) {
      setFormData({
        name: editingLead.name || "",
        email: editingLead.email || "",
        phone: editingLead.phone || "",
        company: editingLead.company || "",
        status: editingLead.status || "New",
        notes: editingLead.notes || "",
      });
    }
  }, [editingLead]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
      status: "New",
      notes: "",
    });

    setEditingLead(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingLead) {
        await API.put(
          `/leads/${editingLead._id}`,
          formData
        );
      } else {
        await API.post("/leads", formData);
      }

      resetForm();
      fetchLeads();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">
        {editingLead
          ? "Edit Lead"
          : "Add New Lead"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-3"
      >
        <input
          className="w-full border p-3 rounded-lg"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          className="w-full border p-3 rounded-lg"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <input
          className="w-full border p-3 rounded-lg"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          className="w-full border p-3 rounded-lg"
          name="company"
          placeholder="Company Name"
          value={formData.company}
          onChange={handleChange}
          required
        />

        <select
          className="w-full border p-3 rounded-lg"
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option>New</option>
          <option>Contacted</option>
          <option>Qualified</option>
          <option>Converted</option>
          <option>Lost</option>
        </select>

        <textarea
          className="w-full border p-3 rounded-lg"
          name="notes"
          placeholder="Notes"
          value={formData.notes}
          onChange={handleChange}
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700"
          >
            {editingLead
              ? "Update Lead"
              : "Add Lead"}
          </button>

          {editingLead && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-500 text-white px-4 rounded-lg"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default LeadForm;