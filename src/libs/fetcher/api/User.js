export default class UserAPI {
  baseUrl = "";

  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  get(id = "") {
    if (id) {
      return fetch(`${this.baseUrl}/users/${id}`);
    }
    return fetch(`${this.baseUrl}/users`);
  }

  getByUsername(username) {
    return fetch(`${this.baseUrl}/users?username=${username}`);
  }

  post(user) {
    return fetch(`${this.baseUrl}/users`, {
      method: "POST",
      body: JSON.stringify(user),
    });
  }

  patch(id, user) {
    return fetch(`${this.baseUrl}/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify(user),
    });
  }

  delete(id) {
    return fetch(`${this.baseUrl}/users/${id}`, {
      method: "DELETE",
    });
  }
}
