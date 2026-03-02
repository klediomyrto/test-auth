import '@testing-library/jest-native/extend-expect';

// Mock alert globally
global.alert = jest.fn();

beforeEach(() => {
  (global.alert as jest.Mock).mockClear();
});
