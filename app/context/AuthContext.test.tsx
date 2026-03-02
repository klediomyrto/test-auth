import React from 'react';
import { renderHook, act, waitFor } from '@testing-library/react-native';
import { AuthProvider, useAuth } from './AuthContext';
import * as SecureStore from 'expo-secure-store';
import axios from 'axios';

jest.mock('expo-secure-store');
jest.mock('axios');

const mockedSecureStore = SecureStore as jest.Mocked<typeof SecureStore>;
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('AuthContext', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockedSecureStore.getItemAsync.mockResolvedValue(null);
    
    // Setup axios defaults mock
    mockedAxios.defaults = {
      headers: {
        common: {}
      }
    } as any;
  });

  it('initializes with null auth state', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    await waitFor(() => {
      expect(result.current.authState?.token).toBeNull();
      expect(result.current.authState?.authenticated).toBeNull();
    });
  });

  it('restores token from secure storage on mount', async () => {
    mockedSecureStore.getItemAsync.mockResolvedValue('stored-token');

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    await waitFor(() => {
      expect(result.current.authState?.token).toBe('stored-token');
      expect(result.current.authState?.authenticated).toBe(true);
    });

    expect(mockedAxios.defaults.headers.common['Authorization']).toBe('Bearer stored-token');
  });

  it('registers user successfully', async () => {
    mockedAxios.post.mockResolvedValueOnce({ data: { email: 'new@test.com' } });

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    let response: any;
    await act(async () => {
      response = await result.current.onRegister!(
        'new@test.com',
        'password'
      );
    });

    expect(response.data.email).toBe('new@test.com');
  });

  it('handles registration error', async () => {
    mockedAxios.post.mockRejectedValueOnce({
      response: { data: { msg: 'User already exists' } }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    let response: any;
    await act(async () => {
      response = await result.current.onRegister!(
        'exists@test.com',
        'password'
      );
    });

    expect(response).toEqual({
      error: true,
      msg: 'User already exists',
    });
  });

  it('logs in user successfully', async () => {
    mockedAxios.post.mockResolvedValueOnce({ data: { token: 'msw-token' } });

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    await act(async () => {
      await result.current.onLogin!(
        'test@test.com',
        'password'
      );
    });

    expect(mockedSecureStore.setItemAsync).toHaveBeenCalledWith(
      'my-jwt',
      'msw-token'
    );

    expect(result.current.authState?.authenticated).toBe(true);
    expect(result.current.authState?.token).toBe('msw-token');
    expect(mockedAxios.defaults.headers.common['Authorization']).toBe('Bearer msw-token');
  });

  it('handles login error', async () => {
    mockedAxios.post.mockRejectedValueOnce({
      response: { data: { msg: 'Invalid credentials' } }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    let response: any;
    await act(async () => {
      response = await result.current.onLogin!(
        'test@test.com',
        'wrong'
      );
    });

    expect(response).toEqual({
      error: true,
      msg: 'Invalid credentials',
    });
  });

  it('logs out user', async () => {
    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    await act(async () => {
      await result.current.onLogout!();
    });

    expect(mockedSecureStore.deleteItemAsync)
      .toHaveBeenCalledWith('my-jwt');

    expect(result.current.authState?.token).toBeNull();
    expect(result.current.authState?.authenticated).toBe(false);
    expect(mockedAxios.defaults.headers.common['Authorization']).toBe('');
  });
});
