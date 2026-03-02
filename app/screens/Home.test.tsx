import React from "react";
import { render, waitFor } from "@testing-library/react-native";
import Home from "../screens/Home";
import axios from 'axios';

jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe("Home Screen", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Default mock response
    mockedAxios.get.mockResolvedValue({
      data: [{ id: 1, _id: "user1" }, { id: 2, _id: "user2" }]
    });
  });

  it("renders users from API", async () => {
    const { getByText } = render(<Home />);

    await waitFor(() => {
      expect(getByText("user1")).toBeTruthy();
      expect(getByText("user2")).toBeTruthy();
    });
  });

  it("shows alert when API call fails", async () => {
    mockedAxios.get.mockRejectedValueOnce(new Error('Network Error'));

    render(<Home />);

    await waitFor(() => {
      expect(global.alert).toHaveBeenCalled();
    });
  });

  it("renders nothing when user list is empty", async () => {
    mockedAxios.get.mockResolvedValueOnce({ data: [] });

    const { queryByText } = render(<Home />);

    await waitFor(() => {
      expect(queryByText("user1")).toBeNull();
      expect(queryByText("user2")).toBeNull();
    });
  });

  it("renders before API responds", () => {
    mockedAxios.get.mockImplementation(() => new Promise(() => {}));

    const { container } = render(<Home />);
    expect(container).toBeDefined();
  });
});
