import { useSelector, useDispatch } from "react-redux";
import { changeCompany } from "../store/store";

const ChangeState = () => {
  const company = useSelector((state: any) => state.company);
  const dispatch = useDispatch();

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>{company}</h2>
      <button onClick={() => dispatch(changeCompany())}>
        Change state
      </button>
    </div>
  );
};

export default ChangeState;
