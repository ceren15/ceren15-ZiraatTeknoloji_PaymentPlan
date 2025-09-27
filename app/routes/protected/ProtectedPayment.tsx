import React from "react";
import PrivateRoute from "../PrivateRoute";
import PaymentPlan from "../../pages/payment"; // kendi path'ine göre düzenle

const ProtectedPayment = () => {
    return (
        <PrivateRoute>
            <PaymentPlan />
        </PrivateRoute>
    );
};

export default ProtectedPayment;
