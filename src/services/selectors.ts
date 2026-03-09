import { RootState } from './store';

export const selectIngredients = (state: RootState) => state.ingredients.items;
export const selectIngredientsLoading = (state: RootState) =>
  state.ingredients.isLoading;
export const selectUser = (state: RootState) => state.user.user;
export const selectIsAuthenticated = (state: RootState) =>
  state.user.isAuthenticated;
export const selectIsAuthChecked = (state: RootState) =>
  state.user.isAuthChecked;
export const selectFeedOrders = (state: RootState) => state.feed.orders;
export const selectFeedTotal = (state: RootState) => state.feed.total;
export const selectFeedTotalToday = (state: RootState) => state.feed.totalToday;
export const selectUserOrders = (state: RootState) => state.order.userOrders;
export const selectCurrentOrder = (state: RootState) =>
  state.order.currentOrder;
export const selectConstructorItems = (state: RootState) =>
  state.burgerConstructor;
export const selectFeed = (state: RootState) => state.feed;
export const selectFeedLoading = (state: RootState) => state.feed.isLoading;
export const selectOrderLoading = (state: RootState) => state.order.isLoading;
export const selectNewOrder = (state: RootState) => state.order.newOrder;
export const selectUserName = (state: RootState) => state.user.user?.name || '';
