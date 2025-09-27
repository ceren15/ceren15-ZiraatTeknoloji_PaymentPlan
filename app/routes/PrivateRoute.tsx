import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";

interface Props {
    children: React.ReactNode;
}

const PrivateRoute = ({ children }: Props) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

    useEffect(() => {
        // Bu kod sadece tarayıcıda çalışır
        const token = localStorage.getItem("token");
        setIsAuthenticated(!!token); // varsa true, yoksa false
    }, []);

    if (isAuthenticated === null) {
        // SSR'da veya ilk render'da null olduğunda hiçbir şey gösterme (veya loader da olabilir)
        return <div>Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/" />;
    }

    return <>{children}</>;
};

export default PrivateRoute;
