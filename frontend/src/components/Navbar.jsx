import {
  useState,
  useRef,
  useEffect
} from "react";

import {

  Bell,

  CheckCheck,

  Trash2

} from "lucide-react";

import {

  formatDistanceToNow

} from "date-fns";

import {

  useNotifications

} from "../context/NotificationContext";

function Navbar() {

  const [open, setOpen] =
    useState(false);

  const dropdownRef =
    useRef(null);

  const {

    notifications,

    unreadCount,

    clearNotifications,

    markAllAsRead

  } = useNotifications();

  console.log(
  "UNREAD COUNT:",
  unreadCount
);


  useEffect(() => {

    function handleClickOutside(
      event
    ) {

      if (

        dropdownRef.current &&

        !dropdownRef.current.contains(
          event.target
        )

      ) {

        setOpen(false);

      }
    }

    document.addEventListener(

      "mousedown",

      handleClickOutside

    );

    return () => {

      document.removeEventListener(

        "mousedown",

        handleClickOutside

      );

    };

  }, []);


  function handleBellClick() {

    setOpen(!open);

    if (!open) {

      markAllAsRead();

    }
  }

  return (

    <div
      className="
        bg-white
        shadow
        p-4
        flex
        justify-between
        items-center
      "
    >

      <h2 className="text-xl font-semibold">

        Event Notification Engine

      </h2>


      <div
        className="relative"
        ref={dropdownRef}
      >

        <button

          onClick={handleBellClick}

          className={`
            relative
            transition-all
            duration-300
            hover:scale-110

            ${

              unreadCount > 0

                ? "animate-pulse"

                : ""

            }
          `}
        >

          <Bell size={24} />

          {

            unreadCount > 0 && (

              <span
                className="
                  absolute
                  -top-2
                  -right-2
                  bg-red-500
                  text-white
                  text-xs
                  font-semibold
                  rounded-full
                  min-w-[22px]
                  h-[22px]
                  flex
                  items-center
                  justify-center
                  px-1
                  shadow
                "
              >

                {unreadCount}

              </span>

            )

          }

        </button>


        {

          open && (

            <div
              className="
                absolute
                right-0
                mt-4
                w-96
                bg-white
                rounded-2xl
                shadow-2xl
                border
                z-50
                overflow-hidden
              "
            >

              {/* Header */}

              <div
                className="
                  flex
                  justify-between
                  items-center
                  p-4
                  border-b
                "
              >

                <h3
                  className="
                    font-bold
                    text-lg
                  "
                >

                  Notifications

                </h3>


                <div
                  className="
                    flex
                    gap-4
                  "
                >

                  <button

                    onClick={
                      markAllAsRead
                    }

                    className="
                      text-green-500
                      hover:text-green-700
                    "

                    title="Mark all as read"
                  >

                    <CheckCheck
                      size={18}
                    />

                  </button>


                  <button

                    onClick={
                      clearNotifications
                    }

                    className="
                      text-red-500
                      hover:text-red-700
                    "

                    title="Clear all"
                  >

                    <Trash2
                      size={18}
                    />

                  </button>

                </div>

              </div>


              {/* List */}

              <div
                className="
                  max-h-[400px]
                  overflow-y-auto
                "
              >

                {

                  notifications.length ===
                    0 && (

                    <div
                      className="
                        p-6
                        text-center
                        text-gray-500
                      "
                    >

                      No notifications

                    </div>

                  )

                }


                {

                  notifications.map(

                    (

                      notification,

                      index

                    ) => (

                      <div

                        key={index}

                        className={`
                          p-4
                          border-b
                          transition-all

                          ${

                            !notification.read

                              ? "bg-blue-50"

                              : "hover:bg-slate-50"

                          }
                        `}
                      >

                        <p
                          className="
                            font-medium
                          "
                        >

                          {

                            notification.type

                          }

                        </p>


                        <p
                          className="
                            text-sm
                            text-gray-600
                            mt-1
                          "
                        >

                          {

                            notification.message

                          }

                        </p>


                        <p
                          className="
                            text-xs
                            text-gray-400
                            mt-2
                          "
                        >

                          {

                            notification.timestamp

                              ? formatDistanceToNow(

                                  new Date(

                                    notification.timestamp

                                  ),

                                  {

                                    addSuffix:
                                      true

                                  }

                                )

                              : "just now"

                          }

                        </p>

                      </div>

                    )

                  )

                }

              </div>

            </div>

          )

        }

      </div>

    </div>

  );
}

export default Navbar;