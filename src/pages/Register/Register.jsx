import "./Register.css";

function Register() {
  return (
    <div className="register">

      <h2>Donor Registration</h2>

      <form>

        <input
          type="text"
          placeholder="Full Name"
        />

        <input
          type="email"
          placeholder="Email"
        />

        <input
          type="text"
          placeholder="Phone Number"
        />

        <select>
          <option>Select Blood Group</option>
          <option>A+</option>
          <option>A-</option>
          <option>B+</option>
          <option>B-</option>
          <option>AB+</option>
          <option>AB-</option>
          <option>O+</option>
          <option>O-</option>
        </select>

        <input
          type="text"
          placeholder="City"
        />

        <input
          type="password"
          placeholder="Password"
        />

        <button>
          Register
        </button>

      </form>

    </div>
  );
}

export default Register;