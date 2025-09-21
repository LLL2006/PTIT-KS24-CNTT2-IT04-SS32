// src/components/ListUser.tsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";

const ListUser: React.FC = () => {
  // lưu ý: trong store.ts bạn để user: userReducer => state.user
  const users = useSelector((state: RootState) => state.user);
  const dispatch = useDispatch();

  const handleDelete = (id: number) => {
    dispatch({ type: "DELETE_USER", payload: id });
  };

  return (
    <div>
      <table
        style={{ borderCollapse: "collapse", width: "100%" }}
        border={1}
        cellPadding={8}
      >
        <thead>
          <tr>
            <th>Id</th>
            <th>Tên</th>
            <th>Giới tính</th>
            <th>Ngày sinh</th>
            <th>Địa chỉ</th>
            <th>Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.id}</td>
              <td>{u.userName}</td>
              <td>{u.gender}</td>
              <td>{u.dateBirth}</td>
              <td>{u.address}</td>
              <td>
                <button style={{ marginRight: "8px" }}>Sửa</button>
                <button onClick={() => handleDelete(u.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ListUser;
