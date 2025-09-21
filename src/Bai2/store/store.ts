// store.ts
import { createStore, combineReducers } from "redux";
import userReducer, { type User } from "./userReducer";

export interface RootState {
  user: User[]; // phải là array
}

const rootReducer = combineReducers<RootState>({
  user: userReducer,
});

const store = createStore(rootReducer);
export default store;
