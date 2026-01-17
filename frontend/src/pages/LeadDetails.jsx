import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";

export default function LeadDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/leads/${id}`)
      .then((res) => {
        setLead(res.data);
        setLoading(false);
      })
      .catch(() => {
        toast.error("Failed to load lead details");
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Loading lead details...
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="p-6 text-center text-red-500">
        Lead not found
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 text-accent hover:underline"
      >
        ← Back to Leads
      </button>

      {/* Lead Card */}
      <div className="bg-white shadow rounded-lg p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-primary">
          {lead.name}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-500">Email</p>
            <p className="font-medium">{lead.email}</p>
          </div>

          <div>
            <p className="text-gray-500">Phone</p>
            <p className="font-medium">{lead.phone}</p>
          </div>

          <div>
            <p className="text-gray-500">Stage</p>
            <span className="inline-block px-3 py-1 text-xs rounded bg-slate-100 text-primary font-medium">
              {lead.stage}
            </span>
          </div>

          <div>
            <p className="text-gray-500">Source</p>
            <p className="font-medium">{lead.source}</p>
          </div>

          <div>
            <p className="text-gray-500">Created At</p>
            <p className="font-medium">
              {new Date(lead.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
