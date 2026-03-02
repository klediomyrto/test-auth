import React from "react";
import { render, fireEvent, waitFor } from "@testing-library/react-native";
import Login from "../screens/Login";
import { useAuth } from "../context/AuthContext";

jest.mock("../context/AuthContext");

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

describe("Login Screen Logic", () => {
  const mockLogin = jest.fn();
  const mockRegister = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();

    mockUseAuth.mockReturnValue({
      onLogin: mockLogin,
      onRegister: mockRegister,
      authState: { token: null, authenticated: false },
    });
  });

  it("calls login with email and password when Sign in is pressed", async () => {
    mockLogin.mockResolvedValue({ data: { token: "token" } });

    const { getByTestId, getByText } = render(<Login />);

    fireEvent.changeText(getByTestId("email-input"), "test@test.com");
    fireEvent.changeText(getByTestId("password-input"), "password");
    fireEvent.press(getByText("Sign in"));

    await waitFor(() => {
      expect(mockLogin).toHaveBeenCalledWith(
        "test@test.com",
        "password"
      );
    });
  });

  it("shows alert when login fails", async () => {
    mockLogin.mockResolvedValue({
      error: true,
      msg: "Invalid credentials",
    });

    const { getByTestId, getByText } = render(<Login />);

    fireEvent.changeText(getByTestId("email-input"), "test@test.com");
    fireEvent.changeText(getByTestId("password-input"), "wrong");
    fireEvent.press(getByText("Sign in"));

    await waitFor(() => {
      expect(global.alert).toHaveBeenCalledWith(
        "Invalid credentials"
      );
    });
  });

  it("calls register and then login on successful registration", async () => {
    mockRegister.mockResolvedValue({ data: { email: "new@test.com" } });
    mockLogin.mockResolvedValue({ data: { token: "token" } });

    const { getByTestId, getByText } = render(<Login />);

    fireEvent.changeText(getByTestId("email-input"), "new@test.com");
    fireEvent.changeText(getByTestId("password-input"), "password");
    fireEvent.press(getByText("Create Account"));

    await waitFor(() => {
      expect(mockRegister).toHaveBeenCalledWith(
        "new@test.com",
        "password"
      );
      expect(mockLogin).toHaveBeenCalledWith(
        "new@test.com",
        "password"
      );
    });
  });

  it("shows alert when registration fails", async () => {
    mockRegister.mockResolvedValue({
      error: true,
      msg: "User exists",
    });

    const { getByTestId, getByText } = render(<Login />);

    fireEvent.changeText(getByTestId("email-input"), "test@test.com");
    fireEvent.changeText(getByTestId("password-input"), "password");
    fireEvent.press(getByText("Create Account"));

    await waitFor(() => {
      expect(global.alert).toHaveBeenCalledWith("User exists");
    });
  });

  it("renders email and password inputs on initial load", () => {
    const { getByTestId } = render(<Login />);

    const emailInput = getByTestId("email-input");
    const passwordInput = getByTestId("password-input");

    expect(emailInput).toBeDefined();
    expect(passwordInput).toBeDefined();
    expect(emailInput.props.value).toBe("");
    expect(passwordInput.props.value).toBe("");
  });
});
