import "./Requests.css";

function Requests() {
  const requests = [
    {
      patient: "Rahul",
      blood: "A+",
      hospital: "Apollo Hospital",
      city: "Hyderabad",
    },
    {
      patient: "Sneha",
      blood: "O-",
      hospital: "KIMS Hospital",
      city: "Vijayawada",
    },
    {
      patient: "Arun",
      blood: "B+",
      hospital: "RIMS Hospital",
      city: "Guntur",
    },
  ];

  return (
    <div className="requests">
      <h1>Blood Requests</h1>

      {requests.map((request, index) => (
        <div className="request-card" key={index}>
          <h3>{request.patient}</h3>
          <p><strong>Blood Group:</strong> {request.blood}</p>
          <p><strong>Hospital:</strong> {request.hospital}</p>
          <p><strong>City:</strong> {request.city}</p>

          <button>Donate Now</button>
        </div>
      ))}
    </div>
  );
}

export default Requests;