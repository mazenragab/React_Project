import React from "react";

const OrderCancel = () => {
  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded text-center">
      <h1 className="text-2xl font-bold text-red-600 mb-4">❌ Payment Cancelled</h1>
      <p className="mb-4">Your payment was not completed. Please try again.</p>
      <a
        href="/order"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Back to Checkout
      </a>
    </div>
  );
};

export default OrderCancel;
