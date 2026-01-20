import '@testing-library/jest-native/extend-expect';

// Mock alert globally
global.alert = jest.fn();
