"use client";
import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user } = useContext(AuthContext);
  const router = useRouter();

  useEffect(() => {
    if (!user) router.push("/login");
    else if (!allowedRoles.includes(user.role.name)) router.push("/unauthorized");
  }, [user]);

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  return children;
}
