function InternshipCard({ internship }) {
  return (
    <div className="card">
      <h2>{internship.title}</h2>

      <h4>{internship.company_name}</h4>

      <p>
        <strong>Profile:</strong>{" "}
        {internship.profile_name}
      </p>

      <p>
        <strong>Location:</strong>{" "}
        {internship.location_names.join(", ")}
      </p>

      <p>
        <strong>Duration:</strong>{" "}
        {internship.duration}
      </p>

      <p>
        <strong>Stipend:</strong>{" "}
        {internship.stipend.salary}
      </p>

      <p>
        <strong>Start Date:</strong>{" "}
        {internship.start_date}
      </p>
    </div>
  );
}

export default InternshipCard;