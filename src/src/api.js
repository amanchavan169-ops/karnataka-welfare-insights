const BASE_URL = "https://armhole-ultimate-hefty.ngrok-free.dev";

export const fetchData = async () => {
  const res = await fetch(`${BASE_URL}/data`);
  return res.json();
};
