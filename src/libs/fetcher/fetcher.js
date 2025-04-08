import UserAPI from "./api/User";
import NotificationAPI from "./api/Notification";
import PostAPI from "./api/Post";
import DraftAPI from "./api/Draft";
const user = new UserAPI(import.meta.env.VITE_API_URL);
const notification = new NotificationAPI(import.meta.env.VITE_API_URL);
const post = new PostAPI(import.meta.env.VITE_API_URL);
const draft = new DraftAPI(import.meta.env.VITE_API_URL);

export default {
  user,
  notification,
  post,
  draft,
};
