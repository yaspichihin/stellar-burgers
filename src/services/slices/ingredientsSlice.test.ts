import reducer from './ingredientsSlice';
import { fetchIngredients } from './ingredientsSlice';
import { TIngredient } from '@utils-types';

const initialState = {
  items: [],
  isLoading: false,
  error: null
};

const mockIngredients: TIngredient[] = [
  {
    _id: '1',
    name: 'Краторная булка N-200i',
    type: 'bun',
    proteins: 80,
    fat: 24,
    carbohydrates: 53,
    calories: 420,
    price: 1255,
    image: 'img.png',
    image_large: 'img-large.png',
    image_mobile: 'img-mobile.png'
  },
  {
    _id: '2',
    name: 'Биокотлета',
    type: 'main',
    proteins: 420,
    fat: 142,
    carbohydrates: 242,
    calories: 4242,
    price: 424,
    image: 'img.png',
    image_large: 'img-large.png',
    image_mobile: 'img-mobile.png'
  }
];

describe('ingredientsSlice', () => {
  it('возвращает начальное состояние', () => {
    expect(reducer(undefined, { type: 'UNKNOWN' })).toEqual(initialState);
  });

  describe('fetchIngredients', () => {
    it('pending: устанавливает isLoading в true и сбрасывает error', () => {
      const stateWithError = {
        ...initialState,
        error: 'Ошибка',
        isLoading: false
      };
      const state = reducer(stateWithError, {
        type: fetchIngredients.pending.type
      });
      expect(state.isLoading).toBe(true);
      expect(state.error).toBeNull();
    });

    it('fulfilled: записывает ингредиенты и снимает isLoading', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: fetchIngredients.fulfilled.type,
        payload: mockIngredients
      });
      expect(state.isLoading).toBe(false);
      expect(state.items).toEqual(mockIngredients);
    });

    it('rejected: записывает ошибку и снимает isLoading', () => {
      const loadingState = { ...initialState, isLoading: true };
      const state = reducer(loadingState, {
        type: fetchIngredients.rejected.type,
        error: { message: 'Ошибка загрузки' }
      });
      expect(state.isLoading).toBe(false);
      expect(state.error).toBe('Ошибка загрузки');
    });
  });
});
