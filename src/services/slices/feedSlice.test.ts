import reducer from './feedSlice';
import { fetchFeed } from './feedSlice';
import { TOrder } from '@utils-types';

const initialState = {
  orders: [],
  total: 0,
  totalToday: 0,
  isLoading: false,
  error: null
};

const mockOrders: TOrder[] = [
  {
    _id: 'order-1',
    status: 'done',
    name: 'Бургер 1',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    number: 1001,
    ingredients: ['1', '2', '1']
  },
  {
    _id: 'order-2',
    status: 'pending',
    name: 'Бургер 2',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z',
    number: 1002,
    ingredients: ['3', '4', '3']
  }
];

describe('feedSlice', () => {
  it('возвращает начальное состояние', () => {
    expect(reducer(undefined, { type: 'UNKNOWN' })).toEqual(initialState);
  });

  describe('fetchFeed', () => {
    it('pending: устанавливает isLoading в true и сбрасывает error', () => {
      const stateWithError = { ...initialState, error: 'Ошибка' };
      const state = reducer(stateWithError, { type: fetchFeed.pending.type });
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('fulfilled: записывает заказы, total и totalToday', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: fetchFeed.fulfilled.type,
        payload: {
          orders: mockOrders,
          total: 100,
          totalToday: 5
        }
      });
      expect(state.isLoading).toBe(false);
      expect(state.orders).toEqual(mockOrders);
      expect(state.total).toBe(100);
      expect(state.totalToday).toBe(5);
    });

    it('rejected: записывает ошибку и снимает isLoading', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: fetchFeed.rejected.type,
        error: { message: 'Ошибка загрузки' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка загрузки');
    });
  });
});
