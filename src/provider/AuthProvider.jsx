import { createContext, useState } from "react";

export const AuthContext = createContext(null);

// NOTE: This is a local, in-memory auth flow for the frontend UI only.
// There is no backend/database connected here — no data is saved
// anywhere and nothing persists after a page refresh.

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  const createUser = (email) => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser = { email, displayName: "", photoURL: "" };
        setUser(newUser);
        setLoading(false);
        resolve(newUser);
      }, 300);
    });
  };

  const updateUserProfile = (name, photo) => {
    return new Promise((resolve) => {
      setUser((prev) => {
        const updated = { ...(prev || {}), displayName: name, photoURL: photo };
        resolve(updated);
        return updated;
      });
    });
  };

  const loginUser = (email) => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const loggedInUser = {
          email,
          displayName: email.split("@")[0],
          photoURL: "",
        };
        setUser(loggedInUser);
        setLoading(false);
        resolve(loggedInUser);
      }, 300);
    });
  };

  const googleLogin = () => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const googleUser = {
          email: "demo.user@gmail.com",
          displayName: "Demo User",
          photoURL: "",
        };
        setUser(googleUser);
        setLoading(false);
        resolve(googleUser);
      }, 300);
    });
  };

  const logoutUser = () => {
    setLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        setUser(null);
        setLoading(false);
        resolve();
      }, 150);
    });
  };

  const authInfo = {
    user,
    loading,
    createUser,
    updateUserProfile,
    loginUser,
    googleLogin,
    logoutUser,
  };

  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
