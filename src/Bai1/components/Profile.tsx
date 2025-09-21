import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../store/store";

export default function Profile() {
  const user = useSelector((state: RootState) => state.user);

  return (
    <div>
      <h2>Thông tin User</h2>
      <p><b>ID:</b> {user.id}</p>
      <p><b>Tên:</b> {user.userName}</p>
      <p><b>Giới tính:</b> {user.gender}</p>
      <p><b>Ngày sinh:</b> {user.dateBirth}</p>
      <p><b>Địa chỉ:</b> {user.address}</p>
    </div>
  );
}
