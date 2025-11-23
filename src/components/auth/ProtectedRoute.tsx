import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged, getAuth } from "firebase/auth";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import { fireBaseApp } from '../../firebase.js';
// import { doc, getDoc, getFirestore } from "firebase/firestore";

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredType?: "ngo" | "donor";
}

export function ProtectedRoute({ children, requiredType }: ProtectedRouteProps) {

  const auth = getAuth(fireBaseApp);
  // const navigate = useNavigate();
  const db = getFirestore(fireBaseApp);

  const [loading, setLoading] = useState(true);
  const [userType, setUserType] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setUserType(null);
        setLoading(false);
        return;
      }

      const snap = await getDoc(doc(db, "users", user.uid));

      if (snap.exists()) {
        const data = snap.data();
        setUserType(data.type);
      } else {
        setUserType(null);
      }

      setLoading(false);
    });

    return () => unsub();
  }, []);

  if (loading) return <div>Loading...</div>;

  // If not logged in → redirect to /auth
  if (!userType) return <Navigate to="/auth" replace />;

  // If wrong account type → send to their dashboard
  if (requiredType && userType !== requiredType) {
    return <Navigate to={`/${userType}`} replace />;
  }

  return <>{children}</>;
}
