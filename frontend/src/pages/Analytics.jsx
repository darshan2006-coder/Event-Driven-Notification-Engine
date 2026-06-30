import { useEffect, useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";

import { api } from "../services/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

function Analytics() {

  const [data, setData] = useState(null);

  useEffect(() => {
    loadAnalytics();
  }, []);

  async function loadAnalytics() {

    try {

      const response =
        await api.get("/analytics");

      setData(response.data);

    } catch (error) {

      console.error(
        "Failed to load analytics:",
        error
      );
    }
  }

  if (!data) {

    return (
      <div className="flex">

        <Sidebar />

        <div className="flex-1 bg-slate-100 min-h-screen">

          <Navbar />

          <div className="p-10">
            <h1 className="text-3xl font-bold">
              Loading Analytics...
            </h1>
          </div>

        </div>

      </div>
    );
  }

  const channelData = [
    {
      name: "SMS",
      value: data.smsCount
    },
    {
      name: "Email",
      value: data.emailCount
    },
    {
      name: "Push",
      value: data.pushCount
    }
  ];

  const statusData = [
    {
      status: "Success",
      count: data.successCount
    },
    {
      status: "Failed",
      count: data.failedCount
    }
  ];

  const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B"
  ];

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen">

        <Navbar />

        <div className="p-10">

          {/* Page Header */}

          <h1 className="text-4xl font-bold mb-8">
            Analytics Dashboard
          </h1>


          {/* Stats Cards */}

          <div className="grid grid-cols-3 gap-6 mb-8">

            <div className="bg-white p-6 rounded-2xl shadow">

              <h3 className="text-gray-500">
                Total Notifications
              </h3>

              <p className="text-4xl font-bold mt-3">
                {data.total}
              </p>

            </div>


            <div className="bg-white p-6 rounded-2xl shadow">

              <h3 className="text-gray-500">
                Successful Deliveries
              </h3>

              <p className="text-4xl font-bold mt-3 text-green-600">
                {data.successCount}
              </p>

            </div>


            <div className="bg-white p-6 rounded-2xl shadow">

              <h3 className="text-gray-500">
                Failed Deliveries
              </h3>

              <p className="text-4xl font-bold mt-3 text-red-600">
                {data.failedCount}
              </p>

            </div>

          </div>


          {/* Charts */}

          <div className="grid grid-cols-2 gap-8">

            {/* Pie Chart */}

            <div className="bg-white p-6 rounded-2xl shadow">

              <h2 className="text-2xl mb-6 font-semibold">
                Notifications by Channel
              </h2>

              <PieChart
                width={400}
                height={300}
              >

                <Pie
                  data={channelData}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={100}
                  label
                >

                  {channelData.map(
                    (entry, index) => (

                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />

                    )
                  )}

                </Pie>

                <Tooltip />

              </PieChart>

            </div>


            {/* Bar Chart */}

            <div className="bg-white p-6 rounded-2xl shadow">

              <h2 className="text-2xl mb-6 font-semibold">
                Delivery Status
              </h2>

              <BarChart
                width={400}
                height={300}
                data={statusData}
              >

                <CartesianGrid
                  strokeDasharray="3 3"
                />

                <XAxis dataKey="status" />

                <YAxis />

                <Tooltip />

                <Bar dataKey="count" />

              </BarChart>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;