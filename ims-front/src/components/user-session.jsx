import { atom } from 'jotai';
import { atomWithStorage, useResetAtom } from "jotai/utils";

// logged in user is stored automatically in localStorage
export const userAtom = atomWithStorage("loggedInUser", null); // initial user is nothing

export const isAuthenticatedAtom = atom((get) => !!get(userAtom));

// export const resetUser = () => useResetAtom(userAtom);
// How to remove user from localStorage:
// const resetUser = useResetAtom(userAtom);
// return <button onClick={resetUser}>Logout</button>;

// remove user from localStorage
export function resetUser() {
  // useResetAtom(userAtom);
  // localStorage.removeItem("loggedInUser");
  // setUser(null);
}
