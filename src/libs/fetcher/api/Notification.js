export default class NotificationAPI {
  baseUrl = "";

  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  get() {
    return fetch(`${this.baseUrl}/notifications`);
  }

  getByToUsername(username, type = null) {
    return fetch(`${this.baseUrl}/notifications?toUsername=${username}${type ? `&type=${type}` : ""}`);
  }

  getByFromUsername(username, type = null) {
    return fetch(`${this.baseUrl}/notifications?fromUsername=${username}${type ? `&type=${type}` : ""}`);
  }

  post(notification) {
    return fetch(`${this.baseUrl}/notifications`, {
      method: "POST",
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(notification),
    });
  }

  patch(id, notification) {
    return fetch(`${this.baseUrl}/notifications/${id}`, {
      method: "PATCH",
      body: JSON.stringify(notification),
    });
  }

  delete(id) {
    return fetch(`${this.baseUrl}/notifications/${id}`, {
      method: "DELETE",
    });
  }
} 