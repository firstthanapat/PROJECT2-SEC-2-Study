import UserAPI from "./api/User";
import NotificationAPI from "./api/Notification";

const user = new UserAPI(import.meta.env.VITE_API_URL);
const notification = new NotificationAPI(import.meta.env.VITE_API_URL);

export default {
  user,
  notification,
};
