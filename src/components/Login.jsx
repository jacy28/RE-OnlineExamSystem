import { useForm } from "../hooks/useForm";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { values, handleChange, resetForm } = useForm({
    username: "",
    password: "",
  });
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(values.username, values.password);
    resetForm();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-xl shadow-lg w-full max-w-md mx-auto"
    >
      <h2 className="text-xl font-bold mb-4">Login</h2>
      <input
        className="w-full p-2 mb-3 border rounded"
        name="username"
        placeholder="Username"
        value={values.username}
        onChange={handleChange}
      />
      <input
        type="password"
        className="w-full p-2 mb-3 border rounded"
        name="password"
        placeholder="Password"
        value={values.password}
        onChange={handleChange}
      />
      <button className="w-full bg-blue-600 text-white py-2 rounded">
        Login
      </button>
    </form>
  );
};

export default Login;
