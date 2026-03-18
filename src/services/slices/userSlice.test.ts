import reducer from './userSlice';
import {
  loginUser,
  registerUser,
  getUser,
  updateUser,
  logoutUser
} from './userSlice';
import { TUser } from '@utils-types';

const initialState = {
  user: null,
  isAuthChecked: false,
  isAuthenticated: false,
  isLoading: false,
  error: null
};

const mockUser: TUser = {
  email: 'test@test.com',
  name: 'Test User'
};

describe('userSlice', () => {
  it('возвращает начальное состояние', () => {
    expect(reducer(undefined, { type: 'UNKNOWN' })).toEqual(initialState);
  });

  describe('loginUser', () => {
    it('pending: устанавливает isLoading в true и сбрасывает error', () => {
      const state = reducer(initialState, { type: loginUser.pending.type });
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('fulfilled: записывает пользователя и устанавливает isAuthenticated', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: loginUser.fulfilled.type,
        payload: mockUser
      });
      expect(state.isLoading).toBe(false);
      expect(state.user).toEqual(mockUser);
      expect(state.isAuthenticated).toBe(true);
    });

    it('rejected: записывает ошибку', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: loginUser.rejected.type,
        error: { message: 'Ошибка входа' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка входа');
    });
  });

  describe('registerUser', () => {
    it('pending: устанавливает isLoading в true', () => {
      const state = reducer(initialState, { type: registerUser.pending.type });
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('fulfilled: записывает пользователя и устанавливает isAuthenticated', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: registerUser.fulfilled.type,
        payload: mockUser
      });
      expect(state.isLoading).toBe(false);
      expect(state.user).toEqual(mockUser);
      expect(state.isAuthenticated).toBe(true);
    });

    it('rejected: записывает ошибку', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: registerUser.rejected.type,
        error: { message: 'Ошибка регистрации' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка регистрации');
    });
  });

  describe('getUser', () => {
    it('pending: устанавливает isLoading в true', () => {
      const state = reducer(initialState, { type: getUser.pending.type });
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: записывает пользователя, isAuthenticated и isAuthChecked', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: getUser.fulfilled.type,
        payload: mockUser
      });
      expect(state.isLoading).toBe(false);
      expect(state.user).toEqual(mockUser);
      expect(state.isAuthenticated).toBe(true);
      expect(state.isAuthChecked).toBe(true);
    });

    it('rejected: устанавливает isAuthChecked и сбрасывает isAuthenticated', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: getUser.rejected.type,
        error: { message: 'Ошибка получения пользователя' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.isAuthChecked).toBe(true);
      expect(state.isAuthenticated).toBe(false);
      expect(state.error).toBe('Ошибка получения пользователя');
    });
  });

  describe('updateUser', () => {
    it('pending: устанавливает isLoading в true', () => {
      const state = reducer(initialState, { type: updateUser.pending.type });
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('fulfilled: обновляет данные пользователя', () => {
      const stateWithUser = {
        ...initialState,
        isLoading: true,
        user: mockUser
      };
      const updatedUser: TUser = { ...mockUser, name: 'Updated Name' };
      const state = reducer(stateWithUser, {
        type: updateUser.fulfilled.type,
        payload: updatedUser
      });
      expect(state.isLoading).toBe(false);
      expect(state.user).toEqual(updatedUser);
    });

    it('rejected: записывает ошибку', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: updateUser.rejected.type,
        error: { message: 'Ошибка обновления' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка обновления');
    });
  });

  describe('logoutUser', () => {
    it('pending: устанавливает isLoading в true', () => {
      const stateWithUser = {
        ...initialState,
        user: mockUser,
        isAuthenticated: true,
        isAuthChecked: true
      };
      const state = reducer(stateWithUser, { type: logoutUser.pending.type });
      expect(state.isLoading).toBe(true);
    });

    it('fulfilled: очищает пользователя и сбрасывает isAuthenticated', () => {
      const stateWithUser = {
        ...initialState,
        user: mockUser,
        isAuthenticated: true,
        isLoading: true
      };
      const state = reducer(stateWithUser, { type: logoutUser.fulfilled.type });
      expect(state.isLoading).toBe(false);
      expect(state.user).toBeNull();
      expect(state.isAuthenticated).toBe(false);
    });

    it('rejected: записывает ошибку', () => {
      const loadingState = {
        ...initialState,
        user: mockUser,
        isAuthenticated: true,
        isLoading: true
      };
      const state = reducer(loadingState, {
        type: logoutUser.rejected.type,
        error: { message: 'Ошибка выхода' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка выхода');
    });
  });
});
