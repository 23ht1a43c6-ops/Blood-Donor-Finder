import "./Login.css";

function Login() {
  return (
    <div className="login">

      <h2>User Login</h2>

      <form>

        <input
          type="email"
          placeholder="Enter Email"
        />

        <input
          type="password"
          placeholder="Enter Password"
        />

        <button>
          Login
        </button>

      </form>

    </div>
  );
}

export default Login;