import Login from "./pages/Login";
import Register from "./pages/Register";
import RegisterEvent from "./pages/RegisterEvent";


function App() {
  return (
    <div className="w-full min-h-screen flex items-start justify-center bg-white">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-8 p-4 md:p-8">
        <Login />
        <Register />
        <RegisterEvent />
      </div>
    </div>
  );
}

export default App;