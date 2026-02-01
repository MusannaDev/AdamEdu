import { createContext } from "react";
import { Member } from "../../lib/types/member";
import { useContext } from "react";


interface GlobalInterface {
  authMember: Member | null;
  setAuthMember: (member: Member | null) => void;
  orderBuilder: Date;
  setOrderBuilder: (input: Date) => void;
}

export const GlobalContext = createContext<GlobalInterface | undefined>(
  undefined
)
 
const useGlobals = () => {
  const context = useContext(GlobalContext);
  if(context === undefined) throw new Error("useGlobals within Provider");
  return context;
}

export default useGlobals;