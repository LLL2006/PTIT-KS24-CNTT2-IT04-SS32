import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../store/store";

const ThemeSwitcher = () => {
  const theme = useSelector((state: any) => state.theme);
  const dispatch = useDispatch();

  const isDark = theme === "dark";

  return (
    <div
      style={{
        backgroundColor: isDark ? "black" : "white",
        color: isDark ? "white" : "black",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column"
      }}
    >
      <label>
        <input
          type="checkbox"
          checked={isDark}
          onChange={() => dispatch(toggleTheme())}
        />
        {isDark ? "Tối" : "Sáng"}
      </label>
    </div>
  );
};

export default ThemeSwitcher;
