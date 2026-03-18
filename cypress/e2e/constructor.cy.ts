const BUN_NAME = 'Краторная булка N-200i';
const MAIN_NAME = 'Биокотлета из марсианской Магнолии';
const ORDER_NUMBER = 12345;

describe('Конструктор бургера', () => {
  beforeEach(() => {
    cy.intercept('GET', /\/api\/ingredients$/, {
      fixture: 'ingredients.json'
    }).as('getIngredients');
    cy.intercept('GET', /\/api\/auth\/user$/, { fixture: 'user.json' }).as(
      'getUser'
    );
    cy.intercept('POST', /\/api\/orders$/, { fixture: 'order.json' }).as(
      'createOrder'
    );

    cy.setCookie('accessToken', 'test-access-token');
    window.localStorage.setItem('refreshToken', 'test-refresh-token');

    cy.visit('/');
    cy.wait('@getIngredients');
  });

  afterEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
  });

  describe('Добавление ингредиентов', () => {
    it('Добавляет булку в конструктор', () => {
      cy.get('[data-cy="ingredient-item"]')
        .contains(BUN_NAME)
        .parents('[data-cy="ingredient-item"]')
        .contains('Добавить')
        .click();

      cy.get('[data-cy="constructor-bun-top"]').should('contain', BUN_NAME);
      cy.get('[data-cy="constructor-bun-bottom"]').should('contain', BUN_NAME);
    });

    it('Добавляет начинку в конструктор', () => {
      cy.get('[data-cy="ingredient-item"]')
        .contains(MAIN_NAME)
        .parents('[data-cy="ingredient-item"]')
        .contains('Добавить')
        .click();

      cy.get('[data-cy="constructor-ingredients"]').should(
        'contain',
        MAIN_NAME
      );
    });
  });

  describe('Модальное окно ингредиента', () => {
    it('Открывает модальное окно при клике на ингредиент', () => {
      cy.get('[data-cy="ingredient-item"]').contains(BUN_NAME).click();
      cy.get('[data-cy="modal"]').should('exist');
      cy.get('[data-cy="modal"]').should('contain', BUN_NAME);
    });

    it('Отображает данные выбранного ингредиента', () => {
      cy.get('[data-cy="ingredient-item"]').contains(MAIN_NAME).click();
      cy.get('[data-cy="modal"]').should('contain', MAIN_NAME);
    });

    it('Закрывает модальное окно по клику на крестик', () => {
      cy.get('[data-cy="ingredient-item"]').contains(BUN_NAME).click();
      cy.get('[data-cy="modal"]').should('exist');
      cy.get('[data-cy="modal-close"]').click();
      cy.get('[data-cy="modal"]').should('not.exist');
    });

    it('Закрывает модальное окно по клику на оверлей', () => {
      cy.get('[data-cy="ingredient-item"]').contains(BUN_NAME).click();
      cy.get('[data-cy="modal"]').should('exist');
      cy.get('[data-cy="modal-overlay"]').click({ force: true });
      cy.get('[data-cy="modal"]').should('not.exist');
    });
  });

  describe('Создание заказа', () => {
    it('Оформляет заказ, проверяет номер и очистку конструктора', () => {
      cy.get('[data-cy="ingredient-item"]')
        .contains(BUN_NAME)
        .parents('[data-cy="ingredient-item"]')
        .contains('Добавить')
        .click();
      cy.get('[data-cy="ingredient-item"]')
        .contains(MAIN_NAME)
        .parents('[data-cy="ingredient-item"]')
        .contains('Добавить')
        .click();

      cy.get('[data-cy="order-button"]').click();
      cy.wait('@createOrder');

      cy.get('[data-cy="modal"]').should('exist');
      cy.get('[data-cy="order-number"]').should('contain', ORDER_NUMBER);

      cy.get('[data-cy="modal-close"]').click();
      cy.get('[data-cy="modal"]').should('not.exist');

      cy.get('[data-cy="constructor-bun-top"]').should('not.exist');
      cy.get('[data-cy="constructor-bun-bottom"]').should('not.exist');
      cy.get('[data-cy="constructor-ingredients"]')
        .should('contain', 'Выберите начинку')
        .should('not.contain', MAIN_NAME);
    });
  });
});
