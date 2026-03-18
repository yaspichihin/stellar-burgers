import reducer, {
  addIngredient,
  removeIngredient,
  moveIngredient,
  clearConstructor
} from './constructorSlice';
import { createOrder } from './orderSlice';
import { TConstructorIngredient, TIngredient } from '@utils-types';

beforeAll(() => {
  Object.defineProperty(global.crypto, 'randomUUID', {
    value: () => 'test-uuid',
    writable: true
  });
});

const mockBun: TIngredient = {
  _id: '1',
  name: 'Краторная булка N-200i',
  type: 'bun',
  proteins: 80,
  fat: 24,
  carbohydrates: 53,
  calories: 420,
  price: 1255,
  image: 'https://code.s3.yandex.net/react/code/bun-02.png',
  image_large: 'https://code.s3.yandex.net/react/code/bun-02-large.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/bun-02-mobile.png'
};

const mockIngredient: TIngredient = {
  _id: '2',
  name: 'Биокотлета из марсианской Магнолии',
  type: 'main',
  proteins: 420,
  fat: 142,
  carbohydrates: 242,
  calories: 4242,
  price: 424,
  image: 'https://code.s3.yandex.net/react/code/meat-01.png',
  image_large: 'https://code.s3.yandex.net/react/code/meat-01-large.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/meat-01-mobile.png'
};

const mockSauce: TIngredient = {
  _id: '3',
  name: 'Соус Spicy-X',
  type: 'sauce',
  proteins: 30,
  fat: 20,
  carbohydrates: 40,
  calories: 30,
  price: 90,
  image: 'https://code.s3.yandex.net/react/code/sauce-02.png',
  image_large: 'https://code.s3.yandex.net/react/code/sauce-02-large.png',
  image_mobile: 'https://code.s3.yandex.net/react/code/sauce-02-mobile.png'
};

describe('constructorSlice', () => {
  const initialState = {
    bun: null,
    ingredients: []
  };

  it('возвращает начальное состояние', () => {
    expect(reducer(undefined, { type: 'UNKNOWN' })).toEqual(initialState);
  });

  describe('addIngredient', () => {
    it('добавляет булку в bun', () => {
      const state = reducer(initialState, addIngredient(mockBun));
      expect(state.bun).not.toBeNull();
      expect(state.bun!.name).toBe(mockBun.name);
      expect(state.bun!._id).toBe(mockBun._id);
      expect(state.bun!.id).toBeDefined();
      expect(state.ingredients).toHaveLength(0);
    });

    it('добавляет начинку в ingredients', () => {
      const state = reducer(initialState, addIngredient(mockIngredient));
      expect(state.bun).toBeNull();
      expect(state.ingredients).toHaveLength(1);
      expect(state.ingredients[0].name).toBe(mockIngredient.name);
      expect(state.ingredients[0].id).toBeDefined();
    });

    it('добавляет соус в ingredients', () => {
      const state = reducer(initialState, addIngredient(mockSauce));
      expect(state.ingredients).toHaveLength(1);
      expect(state.ingredients[0].name).toBe(mockSauce.name);
    });

    it('заменяет булку при повторном добавлении', () => {
      const stateWithBun = reducer(initialState, addIngredient(mockBun));
      const newBun: TIngredient = {
        ...mockBun,
        _id: '10',
        name: 'Другая булка'
      };
      const state = reducer(stateWithBun, addIngredient(newBun));
      expect(state.bun!.name).toBe('Другая булка');
    });
  });

  describe('removeIngredient', () => {
    it('удаляет ингредиент по id', () => {
      const ingredient: TConstructorIngredient = {
        ...mockIngredient,
        id: 'test-id-1'
      };
      const stateWithIngredient = {
        ...initialState,
        ingredients: [ingredient]
      };
      const state = reducer(stateWithIngredient, removeIngredient('test-id-1'));
      expect(state.ingredients).toHaveLength(0);
    });

    it('не удаляет ингредиент с несуществующим id', () => {
      const ingredient: TConstructorIngredient = {
        ...mockIngredient,
        id: 'test-id-1'
      };
      const stateWithIngredient = {
        ...initialState,
        ingredients: [ingredient]
      };
      const state = reducer(stateWithIngredient, removeIngredient('wrong-id'));
      expect(state.ingredients).toHaveLength(1);
    });
  });

  describe('moveIngredient', () => {
    it('меняет порядок ингредиентов', () => {
      const ingredient1: TConstructorIngredient = {
        ...mockIngredient,
        id: 'id-1',
        name: 'First'
      };
      const ingredient2: TConstructorIngredient = {
        ...mockSauce,
        id: 'id-2',
        name: 'Second'
      };
      const ingredient3: TConstructorIngredient = {
        ...mockIngredient,
        id: 'id-3',
        name: 'Third'
      };

      const stateWithIngredients = {
        ...initialState,
        ingredients: [ingredient1, ingredient2, ingredient3]
      };

      const state = reducer(
        stateWithIngredients,
        moveIngredient({ from: 0, to: 2 })
      );
      expect(state.ingredients[0].name).toBe('Second');
      expect(state.ingredients[1].name).toBe('Third');
      expect(state.ingredients[2].name).toBe('First');
    });
  });

  describe('clearConstructor', () => {
    it('очищает конструктор', () => {
      const bun: TConstructorIngredient = { ...mockBun, id: 'bun-id' };
      const ingredient: TConstructorIngredient = {
        ...mockIngredient,
        id: 'ing-id'
      };
      const filledState = { bun, ingredients: [ingredient] };

      const state = reducer(filledState, clearConstructor());
      expect(state.bun).toBeNull();
      expect(state.ingredients).toHaveLength(0);
    });
  });

  describe('createOrder.fulfilled', () => {
    it('очищает конструктор после успешного создания заказа', () => {
      const bun: TConstructorIngredient = { ...mockBun, id: 'bun-id' };
      const ingredient: TConstructorIngredient = {
        ...mockIngredient,
        id: 'ing-id'
      };
      const filledState = { bun, ingredients: [ingredient] };

      const action = {
        type: createOrder.fulfilled.type,
        payload: { order: { number: 123 }, name: 'Test' }
      };

      const state = reducer(filledState, action);
      expect(state.bun).toBeNull();
      expect(state.ingredients).toHaveLength(0);
    });
  });
});
