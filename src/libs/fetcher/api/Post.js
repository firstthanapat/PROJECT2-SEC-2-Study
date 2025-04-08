export default class PostAPI {
    baseUrl = "";
  
    constructor(baseUrl) {
      this.baseUrl = baseUrl;
    }

    get(id = "") {
        if (id) {
          return fetch(`${this.baseUrl}/posts/${id}`);
        }
        return fetch(`${this.baseUrl}/posts`);
    }

    post(post) {
        return fetch(`${this.baseUrl}/posts`, {
            method: "POST",
            body: JSON.stringify(post), 
        });
    }

    patch(id, post) {
        return fetch(`${this.baseUrl}/posts/${id}`, {
            method: "PATCH",
            body: JSON.stringify(post),
        });
    }

    delete(id) {
        return fetch(`${this.baseUrl}/posts/${id}`, {
            method: "DELETE",
        });
    }

    getByUserId(userId) {
        return fetch(`${this.baseUrl}/posts?userId=${userId}`);
    }
}