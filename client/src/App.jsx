import { useEffect, useState } from "react";
import API from "./services/api";
import {
  Users,
  UserPlus,
  BadgeCheck,
  TrendingUp,
} from "lucide-react";

import LeadForm from "./components/LeadForm";
import LeadList from "./components/LeadList";

function App() {
  const [leads, setLeads] = useState([]);
  const [editingLead, setEditingLead] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =useState("All");
  const fetchLeads = async () => {
    try {
      const res = await API.get("/leads");
      setLeads(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm("Delete this lead?")) return;

    try {
      await API.delete(`/leads/${id}`);
      fetchLeads();
    } catch (error) {
      console.error(error);
    }
  };

  const searchLeads = async (query) => {
    try {
      if (!query.trim()) {
        fetchLeads();
        return;
      }

      const res = await API.get(
        `/leads/search?q=${query}`
      );

      setLeads(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const totalLeads = leads.length;

  const newLeads = leads.filter(
    (lead) => lead.status === "New"
  ).length;

  const qualifiedLeads = leads.filter(
    (lead) => lead.status === "Qualified"
  ).length;

  const convertedLeads = leads.filter(
    (lead) => lead.status === "Converted"
  ).length;
  const filteredLeads = statusFilter === "All" ? leads : leads.filter(
        (lead) => lead.status === statusFilter
      );

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-slate-800">
          Lead Management CRM
        </h1>

        <p className="text-slate-500 mt-2 mb-8">
          Manage and track your customer pipeline efficiently
        </p>

        {/* Dashboard Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card
            title="Total Leads"
            value={totalLeads}
            icon={<Users size={28} />}
          />

          <Card
            title="New Leads"
            value={newLeads}
            icon={<UserPlus size={28} />}
          />

          <Card
            title="Qualified"
            value={qualifiedLeads}
            icon={<BadgeCheck size={28} />}
          />

          <Card
            title="Converted"
            value={convertedLeads}
            icon={<TrendingUp size={28} />}
          />
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="🔍 Search by Name, Email or Company"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              searchLeads(e.target.value);
            }}
            className="w-full bg-white border rounded-xl p-4 shadow"
          />
        </div>

        {/* Main Section */}
        <div className="grid lg:grid-cols-3 gap-6">
          <div>
            <LeadForm
              fetchLeads={fetchLeads}
              editingLead={editingLead}
              setEditingLead={setEditingLead}
            />
          </div>

          <div className="lg:col-span-2">
           <LeadList
         leads={filteredLeads}
         onDelete={deleteLead}
         onEdit={setEditingLead}
         statusFilter={statusFilter}
         setStatusFilter={setStatusFilter}
        />
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value, icon }) {
  return (
    <div className="bg-white rounded-xl shadow p-5 hover:shadow-lg transition">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div className="text-blue-600">
          {icon}
        </div>
      </div>
    </div>
  );
}

export default App;