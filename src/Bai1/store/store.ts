import { createStore, combineReducers } from "redux";
import userReducer, { type User } from "./userReducer";

export interface RootState {
  user: User;
}

const rootReducer = combineReducers<RootState>({
  user: userReducer,
});

const store = createStore(rootReducer);

export default store;
