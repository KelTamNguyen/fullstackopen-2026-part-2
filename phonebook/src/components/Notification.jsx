const Notification = ({ message, isError }) => {
  if (!message) {
    return null;
  }

  const notificationType = isError ? "error" : "success";

  return <div className={notificationType}>{message}</div>;
};

export default Notification;
