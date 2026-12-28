const Notification = ({ notification }) => {
  const { message, isError } = notification;
  if (!message) {
    return null;
  }

  const notificationType = isError ? "error" : "success";

  return <div className={notificationType}>{message}</div>;
};

export default Notification;
