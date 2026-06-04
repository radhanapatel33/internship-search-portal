export const getInternships = async () => {
  const response = await fetch("https://internshala.com/hiring/search");

  if (!response.ok) {
    throw new Error("Failed to fetch internships");
  }

  return response.json();
};