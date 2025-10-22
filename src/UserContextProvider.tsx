import { createContext, useState, useEffect } from "react";

export interface User {
  name: string;
  age: number;
  isMarried: boolean;
}

interface UserContextType {
  users: User[] | null;
  addUser: (user: User) => void;
  updateUser: (id: string) => void;
  deleteUserL: (id: string) => void;
}

const contextInitialValues: UserContextType = {
  users: null,
  addUser: () => null,
  updateUser: () => null,
  deleteUserL: () => null,
};

export const UserContext = createContext<UserContextType>(contextInitialValues);

interface Props {
  children: React.ReactNode;
}

export const UserProvider = (props: Props) => {
  const [users, setUsers] = useState<User[] | null>(null);

  useEffect(() => {
    setUsers([{ name: "hey", age: 32, isMarried: false }]);
  }, []);

  const addUser = (user: User) => null;
  const updateUser = (id: string) => null;
  const deleteUserL = (id: string) => null;

  return (
    <UserContext.Provider value={{ users, addUser, updateUser, deleteUserL }}>
      {props.children}
    </UserContext.Provider>
  );
};
