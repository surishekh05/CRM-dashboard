import { useEffect, useState } from "react";
import api from "../api/axios";
import { Filter } from "lucide-react";

export default function LeadsTable() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [sortBy, setSortBy] = useState("createdAt");
  const [order, setOrder] = useState("desc");

  const limit = 10;

  useEffect(() => {
    fetchLeads();
  }, [search, stage, page, sortBy, order]);

  const fetchLeads = async () => {
    const res = await api.get(
      `/leads?search=${search}&stage=${stage}&page=${page}&limit=${limit}&sortBy=${sortBy}&order=${order}`
    );

    setLeads(res.data.leads);
    setPages(res.data.pages);
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setOrder(order === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setOrder("asc");
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-4">
      {/* 🔍 Search + Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <input
          type="text"
          placeholder="Search name or email..."
          className="border px-3 py-2 rounded w-full md:w-1/3"
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />

        <div className="flex items-center gap-2">
          <Filter size={18} />
          <select
            className="border px-3 py-2 rounded"
            value={stage}
            onChange={(e) => {
              setPage(1);
              setStage(e.target.value);
            }}
          >
            <option value="">All Stages</option>
            <option value="New">New</option>
            <option value="Contacted">Contacted</option>
            <option value="Qualified">Qualified</option>
            <option value="Converted">Converted</option>
          </select>
        </div>
      </div>

      {/* 📊 Table */}

      <table className="w-full border-collapse border border-slate-200">
        <thead className="bg-slate-800 text-white">
          <tr>
            <th className="p-3 text-left border">Name</th>
            <th className="p-3 text-left border">Email</th>
            <th className="p-3 text-left border">Stage</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead._id} className="hover:bg-slate-50">
              <td className="p-3 border">{lead.name}</td>
              <td className="p-3 border">{lead.email}</td>
              <td className="p-3 border">{lead.stage}</td>
            </tr>
          ))}
        </tbody>
      </table>


      {/* 📈 Pagination */}
      {pages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-4">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Prev
          </button>

          <span className="text-sm">
            Page <b>{page}</b> of <b>{pages}</b>
          </span>

          <button
            disabled={page === pages}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
