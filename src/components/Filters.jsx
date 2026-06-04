function Filters({
  profile,
  setProfile,
  location,
  setLocation,
  duration,
  setDuration,
  stipend,
  setStipend,
}) {
  return (
    <div className="filters">

      <h3>Filters</h3>

      <input
        type="text"
        placeholder="Profile"
        value={profile}
        onChange={(e) =>
          setProfile(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) =>
          setLocation(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Duration"
        value={duration}
        onChange={(e) =>
          setDuration(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Minimum Stipend"
        value={stipend}
        onChange={(e) =>
          setStipend(e.target.value)
        }
      />

    </div>
  );
}

export default Filters;