import { useEffect, useState } from "react";
import { getInternships } from "../services/internshipApi";
import InternshipCard from "../components/InternshipCard";
import Filters from "../components/Filters";

function Home() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState("");
  const [location, setLocation] = useState("");
  const [duration, setDuration] = useState("");
  const [stipend, setStipend] = useState("");

  const filteredInternships = internships.filter((item) => {
    const profileMatch = item.profile_name
      .toLowerCase()
      .includes(profile.toLowerCase());

    const locationMatch = item.location_names
      .join(" ")
      .toLowerCase()
      .includes(location.toLowerCase());

    const durationMatch = item.duration
      .toLowerCase()
      .includes(duration.toLowerCase());

    const stipendMatch =
      stipend === "" ||
      item.stipend.salaryValue1 >= Number(stipend);

    return (
      profileMatch &&
      locationMatch &&
      durationMatch &&
      stipendMatch
    );
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getInternships();

        const formattedData = data.internship_ids.map(
          (id) => data.internships_meta[id]
        );

        setInternships(formattedData);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return (
    <div className="container">
      <h1>Internship Search Portal</h1>

      <div className="main-layout">

        {/* FILTERS SECTION */}
        <Filters
          profile={profile}
          setProfile={setProfile}
          location={location}
          setLocation={setLocation}
          duration={duration}
          setDuration={setDuration}
          stipend={stipend}
          setStipend={setStipend}
        />

        {/* CARDS SECTION */}
        <div className="cards">

          <h3>
            {filteredInternships.length} Internships Found
          </h3>

          {filteredInternships.map((item) => (
            <InternshipCard
              key={item.id}
              internship={item}
            />
          ))}

        </div>

      </div>
    </div>
  );
}

export default Home;
