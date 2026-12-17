import { createStore, combineReducers } from "redux";
import productsReducer from "./reducers/products";
import postsReducer from "./reducers/posts";

const rootReducer = combineReducers({
  products: productsReducer,
  posts: postsReducer,
});

const store = createStore(rootReducer);

export default store;