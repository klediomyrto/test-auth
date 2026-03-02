import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { Layout } from './App';
import { useAuth } from './app/context/AuthContext';

jest.mock('./app/context/AuthContext');
jest.mock('@react-navigation/native', () => ({
  NavigationContainer: ({ children }: any) => children,
}));
jest.mock('@react-navigation/native-stack', () => ({
  createNativeStackNavigator: () => ({
    Navigator: ({ children }: any) => children,
    Screen: ({ component: Component }: any) => <Component />,
  }),
}));

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

describe('App Layout', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders Login screen when user is not authenticated', () => {
    mockUseAuth.mockReturnValue({
      authState: { token: null, authenticated: false },
      onLogout: jest.fn(),
    });
    
    const { getByTestId } = render(<Layout />);
    expect(getByTestId('email-input')).toBeDefined();
    expect(getByTestId('password-input')).toBeDefined();
  });

  it('renders Home screen when user is authenticated', () => {
    mockUseAuth.mockReturnValue({
      authState: { token: 'test-token', authenticated: true },
      onLogout: jest.fn(),
    });
    
    render(<Layout />);
    // Home screen renders, Login screen does not
    expect(() => screen.getByTestId('email-input')).toThrow();
  });
});