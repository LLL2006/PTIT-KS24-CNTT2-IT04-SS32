import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

export default function Login() {
  const account = useSelector((state: any) => state); // lấy từ store
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();

  // Sau khi đăng ký, tự động điền thông tin vào form login
  useEffect(() => {
    setForm(account);
  }, [account]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "LOGIN", payload: form });
    console.log("Tài khoản đăng nhập:", form);
  };

  return (
    <div style={{ width: "300px" }} className="border rounded text-center p-2">
      <h1>Đăng nhập</h1>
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
          Đăng nhập
        </button>
      </form>
    </div>
  );
}
