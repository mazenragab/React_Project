import React from "react";
import OrderForm from "../components/Order/orderForm";

const OrderPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <OrderForm />
    </div>
  );
};

export default OrderPage;
