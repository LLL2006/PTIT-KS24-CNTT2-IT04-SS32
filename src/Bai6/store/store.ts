import { createStore } from "redux";

// state mặc định: sáng
const initialState = {
  theme: "light"
};

// action types
const TOGGLE_THEME = "TOGGLE_THEME";

// action creator
export const toggleTheme = () => ({
  type: TOGGLE_THEME
});

// reducer
const themeReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case TOGGLE_THEME:
      return {
        ...state,
        theme: state.theme === "light" ? "dark" : "light"
      };
    default:
      return state;
  }
};

// tạo store
export const store = createStore(themeReducer);
