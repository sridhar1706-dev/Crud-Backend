let safeFetch = global.fetch;

if (!safeFetch) {
  const { fetch } = require("undici");
  safeFetch = fetch;
}

class UserSDK {
  constructor(baseURL, token = null) {
    this.baseURL = baseURL.replace(/\/$/, "");
    this.token = token;
  }

  setToken(token) {
    this.token = token;
  }

  async request(endpoint, method = "GET", data = null) {
    const headers = { "Content-Type": "application/json" };

    if (this.token) {
      headers["Authorization"] = `Bearer ${this.token}`;
    }

    const config = { method, headers };
    if (data) config.body = JSON.stringify(data);

    let res;
    try {
      res = await safeFetch(`${this.baseURL}${endpoint}`, config);
    } catch (err) {
      throw new Error("Backend not reachable");
    }

    let result;
    try {
      result = await res.json();
    } catch { result = null; }

    if (!res.ok) throw new Error(result?.message || "API failed");

    return result;
  }

  createUser(data) { return this.request("/user", "POST", data); }
  getAllUsers() { return this.request("/user"); }
  getUserById(id) { return this.request(`/user/${id}`); }
  updateUser(id, data) { return this.request(`/user/${id}`, "PATCH", data); }
  deleteUser(id) { return this.request(`/user/${id}`, "DELETE"); }
  createUserOne(data) { return this.request("/user/createUserone", "POST", data); }
  getAggregatedUserData(email) { return this.request(`/user/getAggregatedUserData/${email}`); }
}

module.exports = UserSDK;
