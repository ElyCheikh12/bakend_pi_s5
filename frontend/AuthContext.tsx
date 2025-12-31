// src/context/AuthContext.tsx
// import axios from "axios";
// import {
//   createContext,
//   useContext,
//   useEffect,
//   useState,
//   ReactNode,
// } from "react";


// type UserType = "entreprise" | "etudiant" | "admin" | null;

// interface AuthContextType {
//   isAuthenticated: boolean;
//   userType: UserType;
//   loading: boolean;
//   login: (userType: UserType) => void;
//   logout: () => Promise<void>;
// }

// const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [userType, setUserType] = useState<UserType>(null);
//   const [loading, setLoading] = useState(true);

//   // 🔄 Vérifier la session au chargement (F5)
//   useEffect(() => {
//     const loadUser = async () => {
//       try {
//         const res = await axios.get("http://127.0.0.1:8000/api/me/", { withCredentials: true });;
//         setIsAuthenticated(true);
//         setUserType(res.data.user_type);
//       } catch (error) {
//         console.log("Auth " , error);
//         setIsAuthenticated(false);
//         setUserType(null);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadUser();
//   }, []);

//   // 🔐 Après login réussi
//   const login = (type: UserType) => {
//     setIsAuthenticated(true);
//     setUserType(type);
//   };

//   // 🚪 Logout propre
//   const logout = async () => {
//     try {
//       await axios.post("http://127.0.0.1:8000/api/logout/");
//     } finally {
//       setIsAuthenticated(false);
//       setUserType(null);
//     }
//   };

//   return (
//     <AuthContext.Provider
//       value={{ isAuthenticated, userType, loading, login, logout }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => {
//   const context = useContext(AuthContext);
//   if (!context)
//     throw new Error("useAuth must be used within AuthProvider");
//   return context;
// };
