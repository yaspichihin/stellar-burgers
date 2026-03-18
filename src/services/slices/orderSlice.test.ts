import reducer, { clearCurrentOrder } from './orderSlice';
import { createOrder, fetchUserOrders, fetchOrderByNumber } from './orderSlice';
import { TOrder } from '@utils-types';

const initialState = {
  currentOrder: null,
  newOrder: null,
  orderName: '',
  userOrders: [],
  isLoading: false,
  error: null
};

const mockOrder: TOrder = {
  _id: 'order-1',
  status: 'done',
  name: 'Тестовый бургер',
  createdAt: '2024-01-01T00:00:00.000Z',
  updatedAt: '2024-01-01T00:00:00.000Z',
  number: 12345,
  ingredients: ['1', '2', '1']
};

describe('orderSlice', () => {
  it('возвращает начальное состояние', () => {
    expect(reducer(undefined, { type: 'UNKNOWN' })).toEqual(initialState);
  });

  describe('clearCurrentOrder', () => {
    it('очищает currentOrder, newOrder и orderName', () => {
      const filledState = {
        ...initialState,
        currentOrder: mockOrder,
        newOrder: mockOrder,
        orderName: 'Тестовый'
      };
      const state = reducer(filledState, clearCurrentOrder());
      expect(state.currentOrder).toBeNull();
      expect(state.newOrder).toBeNull();
      expect(state.orderName).toBe('');
    });
  });

  describe('createOrder', () => {
    it('pending: устанавливает isLoading в true', () => {
      const state = reducer(initialState, { type: createOrder.pending.type });
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('fulfilled: записывает заказ и снимает isLoading', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: createOrder.fulfilled.type,
        payload: { order: mockOrder, name: 'Тестовый бургер' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.orderName).toBe('Тестовый бургер');
      expect(state.newOrder).toEqual({ ...mockOrder, ingredients: [] });
    });

    it('rejected: записывает ошибку и снимает isLoading', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: createOrder.rejected.type,
        error: { message: 'Ошибка создания заказа' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка создания заказа');
    });
  });

  describe('fetchUserOrders', () => {
    it('pending: устанавливает isLoading в true', () => {
      const state = reducer(initialState, {
        type: fetchUserOrders.pending.type
      });
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('fulfilled: записывает заказы пользователя', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: fetchUserOrders.fulfilled.type,
        payload: [mockOrder]
      });
      expect(state.isLoading).toBe(false);
      expect(state.userOrders).toEqual([mockOrder]);
    });

    it('rejected: записывает ошибку', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: fetchUserOrders.rejected.type,
        error: { message: 'Ошибка загрузки заказов' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка загрузки заказов');
    });
  });

  describe('fetchOrderByNumber', () => {
    it('pending: устанавливает isLoading в true', () => {
      const state = reducer(initialState, {
        type: fetchOrderByNumber.pending.type
      });
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('fulfilled: записывает заказ в currentOrder', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: fetchOrderByNumber.fulfilled.type,
        payload: mockOrder
      });
      expect(state.isLoading).toBe(false);
      expect(state.currentOrder).toEqual(mockOrder);
    });

    it('rejected: записывает ошибку', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: fetchOrderByNumber.rejected.type,
        error: { message: 'Ошибка загрузки заказа' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка загрузки заказа');
    });
  });
});
