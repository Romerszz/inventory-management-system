import { useContext } from "react";
import { ToastContext } from "./context/ToastCotext.jsx";

export const useToast = () => useContext(ToastContext);