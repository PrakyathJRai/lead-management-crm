function LeadList({
  leads,
  onEdit,
  onDelete,
  statusFilter,
  setStatusFilter,
}) {
  const getStatusColor = (status) => {
    switch (status) {
      case "New":
        return "bg-blue-100 text-blue-700";
      case "Contacted":
        return "bg-purple-100 text-purple-700";
      case "Qualified":
        return "bg-yellow-100 text-yellow-700";
      case "Converted":
        return "bg-green-100 text-green-700";
      case "Lost":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow p-5">
      <div className="flex flex-col md:flex-row justify-between items-center mb-4">
        <h2 className="text-xl font-bold">
          All Leads ({leads.length})
        </h2>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border p-2 rounded-lg mt-2 md:mt-0"
        >
          <option value="All">All</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Converted">Converted</option>
          <option value="Lost">Lost</option>
        </select>
      </div>

      {leads.length === 0 ? (
        <div className="text-center py-10">
          <h3 className="text-xl font-semibold">
            No Leads Found
          </h3>

          <p className="text-gray-500 mt-2">
            Start by adding your first lead.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left py-3 px-2">Name</th>
                <th className="text-left py-3 px-2">Email</th>
                <th className="text-left py-3 px-2">Company</th>
                <th className="text-left py-3 px-2">Status</th>
                <th className="text-left py-3 px-2">
                  Created Date
                </th>
                <th className="text-left py-3 px-2">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead._id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="py-3 px-2">
                    {lead.name}
                  </td>

                  <td className="py-3 px-2">
                    {lead.email}
                  </td>

                  <td className="py-3 px-2">
                    {lead.company}
                  </td>

                  <td className="py-3 px-2">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
                        lead.status
                      )}`}
                    >
                      {lead.status}
                    </span>
                  </td>

                  <td className="py-3 px-2">
                    {new Date(
                      lead.createdDate
                    ).toLocaleDateString()}
                  </td>

                  <td className="py-3 px-2 space-x-2">
                    <button
                      onClick={() => onEdit(lead)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(lead._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                    >
                      Delete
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

export default LeadList;