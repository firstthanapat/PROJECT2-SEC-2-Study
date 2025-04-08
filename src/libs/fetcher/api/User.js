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

  async search(query) {
    try {
      const response = await fetch(`${this.baseUrl}/users`);
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      const users = await response.json();
      const searchTerm = query.toLowerCase();
      
      return users.filter(user => {
        const username = user.username?.toLowerCase() || '';
        const firstName = user.firstName?.toLowerCase() || '';
        const lastName = user.lastName?.toLowerCase() || '';
        
        return (
          username.includes(searchTerm) ||
          firstName.includes(searchTerm) ||
          lastName.includes(searchTerm)
        );
      });
    } catch (error) {
      console.error('Error in user search:', error);
      return [];
    }
  }
}
