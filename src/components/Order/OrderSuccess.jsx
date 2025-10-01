import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchOrderSuccessAsync } from "../../redux/slices/orderSlice";

const OrderSuccess = () => {
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get("orderId");

  const { currentOrder, loading, error } = useSelector((state) => state.orders);

  useEffect(() => {
    if (orderId) {
      dispatch(fetchOrderSuccessAsync(orderId));
    }
  }, [dispatch, orderId]);

  if (loading) return <p className="text-center mt-6">Loading order...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

  return (
    <div className="max-w-lg mx-auto p-6 bg-white shadow rounded text-center">
      <h1 className="text-2xl font-bold text-green-600 mb-4">
        🎉 Payment Successful!
      </h1>

      {currentOrder ? (
        <div className="space-y-2">
          <p>
            <strong>Order ID:</strong> {currentOrder._id}
          </p>
          <p>
            <strong>Total Paid:</strong> ${currentOrder.totalPrice}
          </p>
          <p>
            <strong>Status:</strong> {currentOrder.orderStatus}
          </p>
        </div>
      ) : (
        <p>No order details available.</p>
      )}

      <a
        href="/"
        className="mt-6 inline-block bg-blue-600 text-white px-4 py-2 rounded"
      >
        Go Home
      </a>
    </div>
  );
};

export default OrderSuccess;
