import "./Home.css";

function Home() {
  return (
    <div className="home">

      <h1>🩸 Blood Donor Finder</h1>

      <p>
        Welcome to Blood Donor Finder.
        Find blood donors quickly and help save lives.
      </p>

      <div className="cards">

        <div className="card">
          <h3>Total Donors</h3>
          <p>250+</p>
        </div>

        <div className="card">
          <h3>Blood Requests</h3>
          <p>40+</p>
        </div>

        <div className="card">
          <h3>Available Donors</h3>
          <p>180+</p>
        </div>

      </div>

    </div>
  );
}

export default Home;