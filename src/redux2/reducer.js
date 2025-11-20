import { TYPES } from "./types";

const initialState = {
  items: []
};

export default function myReducer(state = initialState, action) {
  switch (action.type) {
    case TYPES.ADD:
      return {
        ...state,
        items: [...state.items, action.payload]
      };

    case TYPES.DELETE:
      return {
        ...state,
        items: state.items.filter(item => item.id !== action.payload)
      };

    default:
      return state;
  }
}
