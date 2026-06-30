import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import NotificationCard from "../components/NotificationCard";

import { socket } from "../services/socket";

import {
  useNotifications
} from "../context/NotificationContext";

function Dashboard() {

  const [notifications, setNotifications] =
    useState([]);

  const {
    addNotification
  } = useNotifications();

  useEffect(() => {

    socket.on("notification", (data) => {

  const notification = {
    ...data,
    timestamp:
      data.timestamp || new Date()
  };

  console.log(
  "SOCKET RECEIVED:",
  notification
);

  setNotifications((prev) => [
    notification,
    ...prev
  ]);

  addNotification(notification);

});

    return () => {
      socket.off("notification");
    };

  }, [addNotification]);

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          {/* Header */}

          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <p className="mt-2 text-gray-600">
            Live Notifications
          </p>


          {/* Stats Cards */}

          <div className="grid grid-cols-3 gap-6 mt-8 mb-8">

            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-gray-500">
                Total Notifications
              </h3>

              <p className="text-3xl font-bold mt-2">
                {notifications.length}
              </p>

            </div>


            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-gray-500">
                SMS Delivered
              </h3>

              <p className="text-3xl font-bold mt-2">

                {
                  notifications.filter(
                    n =>
                      n.type ===
                      "TRANSACTION_DEBIT"
                  ).length
                }

              </p>

            </div>


            <div className="bg-white p-6 rounded-xl shadow">

              <h3 className="text-gray-500">
                Active Connections
              </h3>

              <p className="text-3xl font-bold mt-2">
                1
              </p>

            </div>

          </div>


          {/* Notification Feed */}

          <div className="mt-8">

            {notifications.length === 0 && (

              <div className="
                bg-white
                p-6
                rounded-xl
                shadow
                text-center
                text-gray-500
              ">
                No notifications yet...
              </div>

            )}


            {notifications.map(
              (notification, index) => (

                <NotificationCard
                  key={index}
                  notification={notification}
                />

              )
            )}

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;