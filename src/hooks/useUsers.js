import { useState, useEffect } from "react";
import { getUsers } from "../api/userService";
import { mapApiUser } from "../utils/helpers";

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then((res) => {
        const mapped = res.data.map((u, i) => mapApiUser(u, i));
        setUsers(mapped);
        setError(null);
      })
      .catch(() => {
        setError(
          "Failed to load users. Please check your connection and try again.",
        );
      })
      .finally(() => setLoading(false));
  }, []); // runs once on mount

  return { users, setUsers, loading, error, setError };
};
