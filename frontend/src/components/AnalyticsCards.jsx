import { useEffect, useState } from "react";
import api from "../api/axios";

export default function AnalyticsCards() {
  const [data, setData] = useState({});

  useEffect(() => {
    api.get("/leads").then(res => {
      const leads = res.data.leads;
      setData({
        total: res.data.total,
        converted: leads.filter(l => l.stage === "Converted").length,
      });
    });
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
      <div className="bg-white p-4 shadow rounded">Total Leads: {data.total}</div>
      <div className="bg-white p-4 shadow rounded">Converted: {data.converted}</div>
      <div className="bg-white p-4 shadow rounded">Active Pipeline</div>
    </div>
  );
}
