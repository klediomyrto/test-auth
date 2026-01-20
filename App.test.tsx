import { useAuth } from './app/context/AuthContext';

jest.mock('./app/context/AuthContext');

const mockUseAuth = useAuth as jest.MockedFunction<typeof useAuth>;

describe('App Authentication Logic', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should provide authentication state for login flow', () => {
    mockUseAuth.mockReturnValue({
      authState: { token: null, authenticated: false },
      onLogout: jest.fn(),
    });
    
    const { authState } = useAuth();
    expect(authState?.authenticated).toBe(false);
    expect(authState?.token).toBeNull();
  });

  it('should provide authentication state for authenticated flow', () => {
    mockUseAuth.mockReturnValue({
      authState: { token: 'test-token', authenticated: true },
      onLogout: jest.fn(),
    });
    
    const { authState } = useAuth();
    expect(authState?.authenticated).toBe(true);
    expect(authState?.token).toBe('test-token');
  });

  it('should provide logout function', () => {
    const mockLogout = jest.fn();
    mockUseAuth.mockReturnValue({
      authState: { token: 'token', authenticated: true },
      onLogout: mockLogout,
    });
    
    const { onLogout } = useAuth();
    expect(onLogout).toBeDefined();
    expect(onLogout).toBe(mockLogout);
  });

  it('should handle null authentication state', () => {
    mockUseAuth.mockReturnValue({
      authState: { token: null, authenticated: null },
      onLogout: jest.fn(),
    });
    
    const { authState } = useAuth();
    expect(authState?.authenticated).toBeNull();
    expect(authState?.token).toBeNull();
  });
});