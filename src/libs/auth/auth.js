import { Fetcher } from "@/libs";

const signIn = async (username, password) => {
  const response = await Fetcher.user.getByUsername(username);

  if (response.status === 200) {
    const users = await response.json();
    for (const user of users) {
      if (user.username === username && user.password === password) {
        return user;
      }
    }
  }

  throw new Error("Invalid username or password");
};

export default {
  signIn,
};
