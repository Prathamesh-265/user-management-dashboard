import { DEPARTMENTS } from "./constants";

// JSONPlaceholder returns a single name string and no department field
export const mapApiUser = (user, index) => {
  const names = user.name.split(" ");
  return {
    id: user.id,
    firstName: names[0] || "",
    lastName: names.slice(1).join(" ") || "",
    email: user.email,
    department: DEPARTMENTS[index % DEPARTMENTS.length],
  };
};

export const generateId = () => Date.now() + Math.floor(Math.random() * 1000);

// Avoids repeating try/catch/finally blocks across all CRUD handlers
export const withLoading = async (setLoading, fn, onError) => {
  setLoading(true);
  try {
    await fn();
  } catch {
    onError();
  } finally {
    setLoading(false);
  }
};
