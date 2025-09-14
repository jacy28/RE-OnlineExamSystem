import { useAuth } from "./context/AuthContext";
import Login from "./components/Login";
import Exam from "./components/Exam";

function App() {
  const { user, role, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">
      {user ? (
        <>
          <div className="flex justify-between w-full max-w-2xl mb-6">
            <p>
              Logged in as <b>{user.username}</b> ({role})
            </p>
            <button
              onClick={logout}
              className="bg-red-500 px-4 py-1 text-white rounded"
            >
              Logout
            </button>
          </div>
          {role === "student" ? (
            <Exam />
          ) : (
            <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-xl text-center">
              <h2 className="text-xl font-bold mb-2">Teacher Dashboard</h2>
              <p>You can manage questions here (future feature).</p>
            </div>
          )}
        </>
      ) : (
        <Login />
      )}
    </div>
  );
}

export default App;
