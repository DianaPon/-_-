export const ADD_POST = "ADD_POST";
export const DELETE_POST = "DELETE_POST";

export const addPost = (title, text) => ({
  type: ADD_POST,
  payload: {
    id: Date.now(),
    title,
    text,
    date: new Date().toLocaleString(),
  },
});

export const deletePost = (id) => ({
  type: DELETE_POST,
  payload: id,
});