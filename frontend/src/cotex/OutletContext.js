import { createContext, useContext, useRef } from "react";
const OutletContext = createContext();

export function OutletProvider({ children }) {
  const featuredRef = useRef();
  const monthRef = useRef();
  const navbarRef = useRef();
  const paths = [
    "",
    "/users",
    "/festivals",
    "/feedbacks",
    "/Country",
    "/religion",
    "/file&img",
    "/categories",
    "/faq",
  ];
  return (
    <OutletContext.Provider value={{ featuredRef, monthRef, navbarRef, paths }}>
      {children}
    </OutletContext.Provider>
  );
}

export const useOutlet = () => useContext(OutletContext);
