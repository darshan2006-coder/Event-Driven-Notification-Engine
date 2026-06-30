function NotificationCard({ notification }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow mb-4">

      <h3 className="font-bold">
        {notification.type}
      </h3>

      <p className="text-gray-600 mt-2">
        {notification.message}
      </p>

      <p className="text-sm text-gray-400 mt-2">
        {new Date(
          notification.timestamp
        ).toLocaleString()}
      </p>

    </div>
  );
}

export default NotificationCard;