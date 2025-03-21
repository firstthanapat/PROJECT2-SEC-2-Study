export default class AuthAPI {
  baseUrl = "";

  constructor(baseUrl) {
    this.baseUrl = baseUrl;
  }

  post(user) {
    return fetch(`${this.baseUrl}/auth/signin`, {
      method: "POST",
      body: JSON.stringify(user),
    });
  }
  
}
