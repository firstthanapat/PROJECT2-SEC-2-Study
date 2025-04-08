import UserAPI from "./api/User";


const user = new UserAPI(import.meta.env.VITE_API_URL);


export default {
  user
};
