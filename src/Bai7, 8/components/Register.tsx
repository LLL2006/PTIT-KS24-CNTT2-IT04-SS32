import { useState } from "react";
import { useDispatch } from "react-redux";

export default function Register({ onSwitch }: { onSwitch: () => void }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "REGISTER", payload: form });
    onSwitch(); // chuyển sang Login
  };

  return (
    <div style={{ width: "300px" }} className="border rounded text-center p-2">
      <h1>Đăng ký</h1>
      <form onSubmit={handleSubmit} className="d-flex flex-column gap-2">
        <input
          type="email"
          name="email"
          className="form-control"
          placeholder="Nhập email..."
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          name="password"
          className="form-control"
          placeholder="Nhập mật khẩu..."
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit" className="btn btn-primary w-100">
          Đăng ký
        </button>
      </form>
    </div>
  );
}
