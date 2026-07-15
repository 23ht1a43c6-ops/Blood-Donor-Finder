import "./Donors.css";

function Donors() {
  const donors = [
    { name: "Ramesh", blood: "A+", city: "Hyderabad" },
    { name: "Suresh", blood: "B+", city: "Vijayawada" },
    { name: "Priya", blood: "O+", city: "Guntur" },
    { name: "Anitha", blood: "AB+", city: "Visakhapatnam" },
  ];

  return (
    <div className="donors">
      <h1>Blood Donors</h1>

      {donors.map((donor, index) => (
        <div className="donor-card" key={index}>
          <h3>{donor.name}</h3>
          <p><strong>Blood Group:</strong> {donor.blood}</p>
          <p><strong>City:</strong> {donor.city}</p>
          <button>Request Blood</button>
        </div>
      ))}
    </div>
  );
}

export default Donors;