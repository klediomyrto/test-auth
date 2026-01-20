// Simple mock server for tests
import { API_URL } from "../app/context/AuthContext";

// Mock axios responses
const mockResponses: Record<string, any> = {
  [`POST:${API_URL}/users`]: (data: any) => {
    if (data.email === "exists@test.com") {
      throw { response: { data: { msg: "User already exists" }, status: 400 } };
    }
    return { data: { email: data.email }, status: 201 };
  },
  [`POST:${API_URL}/auth`]: (data: any) => {
    if (data.password === "wrong") {
      throw { response: { data: { msg: "Invalid credentials" }, status: 401 } };
    }
    return { data: { token: "msw-token" }, status: 200 };
  },
  [`GET:${API_URL}/users`]: () => {
    return { data: [{ id: 1, _id: "user1" }, { id: 2, _id: "user2" }] };
  }
};

export { mockResponses };
