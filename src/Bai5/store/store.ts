import { createStore } from "redux";

// State ban đầu
const initialState = {
  company: "Rikkei Academy"
};

// Action types
const CHANGE_COMPANY = "CHANGE_COMPANY";

// Action creator
export const changeCompany = () => ({
  type: CHANGE_COMPANY
});

// Reducer
const companyReducer = (state = initialState, action: any) => {
  switch (action.type) {
    case CHANGE_COMPANY:
      return {
        ...state,
        company: "RikkeiSoft"
      };
    default:
      return state;
  }
};

// Tạo store
export const store = createStore(companyReducer);
