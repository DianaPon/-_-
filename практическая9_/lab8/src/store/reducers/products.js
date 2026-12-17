import {
  ADD_PRODUCT,
  UPDATE_PRODUCT,
  DELETE_PRODUCT,
  SET_EDITING_PRODUCT,
} from "../actions/products";

const initialState = {
  products: [],
  editingProduct: null,
};

export default function productsReducer(state = initialState, action) {
  switch (action.type) {
    case ADD_PRODUCT:
      return {
        ...state,
        products: [...state.products, action.payload],
      };
    case UPDATE_PRODUCT:
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
        editingProduct: null,
      };
    case DELETE_PRODUCT:
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload),
      };
    case SET_EDITING_PRODUCT:
      return {
        ...state,
        editingProduct: action.payload,
      };
    default:
      return state;
  }
}