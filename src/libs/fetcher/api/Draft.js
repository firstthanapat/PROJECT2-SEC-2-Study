export default class DraftAPI {
    baseUrl = "";
  
    constructor(baseUrl) {
      this.baseUrl = baseUrl;
    }

    get() {
        return fetch(`${this.baseUrl}/drafts`);
    }

    post(draft) {
        return fetch(`${this.baseUrl}/drafts`, {
            method: "POST",
            body: JSON.stringify(draft),
        });
    }

    patch(id, draft) {
        return fetch(`${this.baseUrl}/drafts/${id}`, {
            method: "PATCH",
            body: JSON.stringify(draft),
        });
    }

    delete(id) {
        return fetch(`${this.baseUrl}/drafts/${id}`, {
            method: "DELETE",
        });
    }

    getByUserId(userId) {
        return fetch(`${this.baseUrl}/drafts?userId=${userId}`);
    }
}