import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  MessageSquare,
  Mail,
  MessageCircle,
  Moon,
  Save
} from "lucide-react";

import { api } from "../services/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ToggleSwitch from "../components/ToggleSwitch";

function Preferences() {

  const [preferences, setPreferences] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadPreferences();
  }, []);

  async function loadPreferences() {

    try {

      const response =
        await api.get("/preferences");

      setPreferences(response.data);

    } catch (error) {

      toast.error(
        "Failed to load preferences"
      );
    }
  }

  async function savePreferences() {

    try {

      setSaving(true);

      await api.put(
        "/preferences",
        preferences
      );

      toast.success(
        "Preferences saved successfully!"
      );

    } catch (error) {

      toast.error(
        "Failed to save preferences"
      );

    } finally {

      setSaving(false);
    }
  }

  if (!preferences) {

    return (
      <div className="flex">

        <Sidebar />

        <div className="flex-1">

          <Navbar />

          <div className="p-10">
            Loading preferences...
          </div>

        </div>

      </div>
    );
  }

  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-slate-100 min-h-screen">

        <Navbar />

        <div className="max-w-6xl mx-auto p-10">

          {/* Header */}

          <div className="mb-10">

            <h1 className="text-5xl font-bold">
              Notification Preferences
            </h1>

            <p className="mt-3 text-gray-500 text-lg">
              Manage how notifications are delivered.
            </p>

          </div>


          <div className="grid md:grid-cols-2 gap-8">

            {/* Delivery Channels */}

            <div
              className="
                bg-white p-8 rounded-3xl shadow
                transition-all duration-300
                hover:shadow-2xl
                hover:-translate-y-1
              "
            >

              <h2 className="text-3xl font-bold mb-8">
                Delivery Channels
              </h2>


              <div className="space-y-8">

                {/* SMS */}

                <div className="flex items-center justify-between">

                  <div className="flex gap-4">

                    <MessageSquare
                      size={28}
                      className="text-blue-500"
                    />

                    <div>

                      <h3 className="font-semibold text-xl">
                        SMS Notifications
                      </h3>

                      <p className="text-gray-500">
                        Receive transaction alerts
                      </p>

                    </div>

                  </div>

                  <ToggleSwitch
                    checked={preferences.smsEnabled}
                    onChange={(value) =>
                      setPreferences({
                        ...preferences,
                        smsEnabled: value
                      })
                    }
                  />

                </div>


                {/* Email */}

                <div className="flex items-center justify-between">

                  <div className="flex gap-4">

                    <Mail
                      size={28}
                      className="text-green-500"
                    />

                    <div>

                      <h3 className="font-semibold text-xl">
                        Email Notifications
                      </h3>

                      <p className="text-gray-500">
                        Receive email updates
                      </p>

                    </div>

                  </div>

                  <ToggleSwitch
                    checked={preferences.emailEnabled}
                    onChange={(value) =>
                      setPreferences({
                        ...preferences,
                        emailEnabled: value
                      })
                    }
                  />

                </div>


                {/* WhatsApp */}

                <div className="flex items-center justify-between">

                  <div className="flex gap-4">

                    <MessageCircle
                      size={28}
                      className="text-emerald-500"
                    />

                    <div>

                      <h3 className="font-semibold text-xl">
                        WhatsApp Notifications
                      </h3>

                      <p className="text-gray-500">
                        Receive WhatsApp messages
                      </p>

                    </div>

                  </div>

                  <ToggleSwitch
                    checked={preferences.whatsappEnabled}
                    onChange={(value) =>
                      setPreferences({
                        ...preferences,
                        whatsappEnabled: value
                      })
                    }
                  />

                </div>

              </div>

            </div>


            {/* Limits & Quiet Hours */}

            <div
              className="
                bg-white p-8 rounded-3xl shadow
                transition-all duration-300
                hover:shadow-2xl
                hover:-translate-y-1
              "
            >

              <h2 className="text-3xl font-bold mb-8">
                Limits & Quiet Hours
              </h2>


              {/* Daily Limit */}

              <div className="mb-8">

                <label className="font-semibold text-xl">
                  Daily Limit
                </label>

                <input
                  type="number"
                  value={preferences.dailyLimit}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      dailyLimit:
                        Number(e.target.value)
                    })
                  }
                  className="
                    mt-3 w-full
                    border border-gray-300
                    rounded-2xl
                    p-4 text-lg
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500
                  "
                />

              </div>


              {/* Quiet Hours */}

              <div className="grid grid-cols-2 gap-6 mb-8">

                <div>

                  <label className="font-medium">
                    Quiet Start
                  </label>

                  <input
                    type="time"
                    value={
                      preferences.quietHoursStart
                    }
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        quietHoursStart:
                          e.target.value
                      })
                    }
                    className="
                      mt-2 w-full
                      border border-gray-300
                      rounded-2xl
                      p-4
                    "
                  />

                </div>


                <div>

                  <label className="font-medium">
                    Quiet End
                  </label>

                  <input
                    type="time"
                    value={
                      preferences.quietHoursEnd
                    }
                    onChange={(e) =>
                      setPreferences({
                        ...preferences,
                        quietHoursEnd:
                          e.target.value
                      })
                    }
                    className="
                      mt-2 w-full
                      border border-gray-300
                      rounded-2xl
                      p-4
                    "
                  />

                </div>

              </div>


              {/* DND */}

              <div className="flex items-center justify-between">

                <div className="flex gap-4">

                  <Moon
                    size={28}
                    className="text-purple-500"
                  />

                  <div>

                    <h3 className="font-semibold text-xl">
                      Enable DND
                    </h3>

                    <p className="text-gray-500">
                      Respect TRAI DND rules
                    </p>

                  </div>

                </div>

                <ToggleSwitch
                  checked={preferences.dndEnabled}
                  onChange={(value) =>
                    setPreferences({
                      ...preferences,
                      dndEnabled: value
                    })
                  }
                />

              </div>

            </div>

          </div>


          {/* Save Button */}

          <div className="flex justify-end mt-10">

            <button
              onClick={savePreferences}
              disabled={saving}
              className="
                flex items-center gap-3
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-10 py-4
                rounded-2xl
                shadow-lg
                transition-all duration-300
                hover:scale-105
                disabled:opacity-50
              "
            >
              <Save size={20} />

              {saving ? "Saving..." : "Save Preferences"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Preferences;