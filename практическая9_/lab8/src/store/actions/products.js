export const ADD_PRODUCT = "ADD_PRODUCT";
export const UPDATE_PRODUCT = "UPDATE_PRODUCT";
export const DELETE_PRODUCT = "DELETE_PRODUCT";
export const SET_EDITING_PRODUCT = "SET_EDITING_PRODUCT";

export const addProduct = (product) => ({
  type: ADD_PRODUCT,
  payload: { ...product, id: Date.now() },
});

export const updateProduct = (product) => ({
  type: UPDATE_PRODUCT,
  payload: product,
});

export const deleteProduct = (id) => ({
  type: DELETE_PRODUCT,
  payload: id,
});

export const setEditingProduct = (product) => ({
  type: SET_EDITING_PRODUCT,
  payload: product,
});