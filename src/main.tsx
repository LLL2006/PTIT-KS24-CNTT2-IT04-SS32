// main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
// import store from "./Bai1/store/store"; 
// import store from "./Bai2/store/store";
// import store from "./Bai3/store/store";
// import store from "./Bai4/store/store";
// import { store } from "./Bai5/store/store";
// import { store } from "./Bai6/store/store";
import store from "./Bai7, 8/store/store";
import Auth from "./Bai7, 8/store/auth";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider store={store}>
      <Auth />
    </Provider>
  </React.StrictMode>
);
