// src/store/randomReducer.ts
const initialState: number[] = [];

interface Action {
  type: string;
  payload?: number;
}

export default function randomReducer(state = initialState, action: Action) {
  switch (action.type) {
    case "ADD_RANDOM_NUMBER":
      return [...state, action.payload!];
    default:
      return state;
  }
}
