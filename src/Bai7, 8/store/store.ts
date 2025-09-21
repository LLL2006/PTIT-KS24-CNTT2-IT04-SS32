import { createStore } from "redux";

// state ban đầu
const initialState = {
  email: "",
  password: ""
};

// reducer
function accountReducer(state = initialState, action: any) {
  switch (action.type) {
    case "REGISTER":
      return {
        email: action.payload.email,
        password: action.payload.password,
      };
    case "LOGIN":
      console.log("Đăng nhập với:", action.payload);
      return state; // không thay đổi store khi login
    default:
      return state;
  }
}

// tạo store
const store = createStore(accountReducer);
export default store;
