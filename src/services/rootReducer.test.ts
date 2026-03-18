import rootReducer from './rootReducer';

describe('rootReducer', () => {
  it('возвращает корректное начальное состояние при неизвестном экшене', () => {
    const state = rootReducer(undefined, { type: 'UNKNOWN_ACTION' });

    expect(state).toEqual({
      ingredients: {
        items: [],
        isLoading: false,
        error: null
      },
      feed: {
        orders: [],
        total: 0,
        totalToday: 0,
        isLoading: false,
        error: null
      },
      user: {
        user: null,
        isAuthChecked: false,
        isAuthenticated: false,
        isLoading: false,
        error: null
      },
      order: {
        currentOrder: null,
        newOrder: null,
        orderName: '',
        userOrders: [],
        isLoading: false,
        error: null
      },
      burgerConstructor: {
        bun: null,
        ingredients: []
      }
    });
  });
});
