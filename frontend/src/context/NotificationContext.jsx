import {
  createContext,
  useContext,
  useState
} from "react";

const NotificationContext =
  createContext();

export function NotificationProvider({
  children
}) {

  const [notifications,
    setNotifications] =
    useState([]);

  function addNotification(
    notification
  ) {
     console.log(
    "ADDING TO CONTEXT:",
    notification
  );

    setNotifications(prev => [

      {
        ...notification,
        read: false
      },

      ...prev

    ]);
  }

  function clearNotifications() {
    setNotifications([]);
  }

  function markAllAsRead() {

    setNotifications(prev =>
      prev.map(notification => ({
        ...notification,
        read: true
      }))
    );
  }

  const unreadCount =
    notifications.filter(
      n => !n.read
    ).length;

  return (

    <NotificationContext.Provider
      value={{

        notifications,

        addNotification,

        clearNotifications,

        markAllAsRead,

        unreadCount

      }}
    >

      {children}

    </NotificationContext.Provider>

  );
}

export function useNotifications() {

  return useContext(
    NotificationContext
  );
}