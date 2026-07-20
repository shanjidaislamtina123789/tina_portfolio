import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDDKLXdVUGlcMkpz2_JFunXgiJkgpmSrDQ",
  authDomain: "portfolio-admin-b8259.firebaseapp.com",
  projectId: "portfolio-admin-b8259",
  storageBucket: "portfolio-admin-b8259.firebasestorage.app",
  messagingSenderId: "305430228852",
  appId: "1:305430228852:web:66d4abe2d869bcb1a8c621",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);