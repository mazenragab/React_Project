import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCartAsync,
  updateCartItemAsync,
  removeCartItemAsync,
  clearCartAsync,
} from "../redux/slices/cartSlice";
import { createOrderAsync } from "../redux/slices/orderSlice";
import {
  Box,
  Typography,
  Button,
  IconButton,
  TextField,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import toast from "react-hot-toast";

export default function Cart() {
  const dispatch = useDispatch();
  const { cartItems, totalCartPrice, loading, error } = useSelector(
    (state) => state.cart
  );
  const { loading: orderLoading } = useSelector((state) => state.orders);

  const [quantities, setQuantities] = useState({});
  const [editedItems, setEditedItems] = useState({});
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cash");

  // ✅ Fetch cart on mount
  useEffect(() => {
    dispatch(fetchCartAsync());
  }, [dispatch]);

  // ✅ Sync quantities with cart items
  useEffect(() => {
    if (cartItems) {
      const qtys = {};
      cartItems.forEach((item) => {
        qtys[item.product._id] = item.quantity;
      });
      setQuantities(qtys);
      setEditedItems({});
    }
  }, [cartItems]);

  // ✅ Show errors
  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  // ✅ Handle quantity change
  const handleQuantityChange = (productId, newQty, maxStock) => {
    if (isNaN(newQty) || newQty < 1) newQty = 1;
    if (newQty > maxStock) {
      toast.error(`Only ${maxStock} item(s) in stock`, {
        position: "bottom-center",
        duration: 3000,
      });
      newQty = maxStock;
    }

    setQuantities((prev) => ({
      ...prev,
      [productId]: newQty,
    }));

    setEditedItems((prev) => ({
      ...prev,
      [productId]:
        newQty !== cartItems.find((i) => i.product._id === productId)?.quantity,
    }));
  };

  // ✅ Update all changed quantities
  const handleUpdateAll = async () => {
    const updates = Object.keys(editedItems).filter((id) => editedItems[id]);
    for (let id of updates) {
      const resultAction = await dispatch(
        updateCartItemAsync({ id, quantity: quantities[id] })
      );

      if (updateCartItemAsync.rejected.match(resultAction)) {
        toast.error(resultAction.payload || "Failed to update quantities", {
          position: "bottom-center",
        });
        return;
      }
    }

    toast.success("Quantities updated", { position: "bottom-center" });
    setEditedItems({});
    dispatch(fetchCartAsync());
  };

  // ✅ Remove item
  const handleRemove = async (itemId) => {
    const result = await dispatch(removeCartItemAsync(itemId));
    if (removeCartItemAsync.rejected.match(result)) {
      toast.error(result.payload || "Failed to remove product");
      return;
    }
    toast.success("Product removed successfully");
    dispatch(fetchCartAsync());
  };

  // ✅ Clear cart
  const handleClear = async () => {
    const result = await dispatch(clearCartAsync());
    if (clearCartAsync.rejected.match(result)) {
      toast.error(result.payload || "Failed to clear cart");
      return;
    }
    toast.success("Cart cleared successfully");
  };

  // ✅ Checkout
  const handleCheckout = async () => {
    const orderData = { paymentMethod };
    const resultAction = await dispatch(createOrderAsync(orderData));

    if (createOrderAsync.rejected.match(resultAction)) {
      toast.error(resultAction.payload || "Order failed");
      return;
    }

    toast.success("Order created successfully");

    if (paymentMethod === "cash") {
      dispatch(clearCartAsync()); // ✅ Clear cart after cash payment
    }

    setCheckoutOpen(false);
  };

  // ✅ Empty cart UI
  if (!loading && (!cartItems || cartItems.length === 0)) {
    return (
      <Box textAlign="center" mt={5}>
        <Typography variant="h5" gutterBottom>
          Your cart is currently empty.
        </Typography>
        <Button
          variant="contained"
          color="success"
          onClick={() => (window.location.href = "/products")}
        >
          Return to Shop
        </Button>
      </Box>
    );
  }

  if (loading)
    return <Typography p={6}>Loading your cart, please wait...</Typography>;

  // ✅ Cart UI
  return (
    <Box p={4} bgcolor="#f5f5f5" minHeight="100vh">
      <Typography variant="h4" mb={3}>
        My Cart
      </Typography>

      <Box bgcolor="white" p={3} borderRadius={2} boxShadow={2}>
        {cartItems.map((item) => {
          const productId = item.product._id;
          const itemId = item._id;
          const productImage =
            item.product.Images?.[0] || "https://via.placeholder.com/80";

          return (
            <Box
              key={itemId}
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              p={2}
              mb={2}
              border="1px solid #ddd"
              borderRadius="8px"
            >
              {/* Product Info */}
              <Box display="flex" alignItems="center">
                <img
                  src={productImage}
                  alt={item.product.name || "Product"}
                  style={{
                    width: "80px",
                    height: "80px",
                    objectFit: "cover",
                    marginRight: "16px",
                  }}
                />
                <Typography>{item.product.name}</Typography>
              </Box>

              {/* Price */}
              <Typography>${item.price}</Typography>

              {/* Quantity Input */}
              <TextField
                type="number"
                value={quantities[productId]}
                inputProps={{
                  min: 1,
                  max: item.product.quantity,
                  style: { textAlign: "center" },
                }}
                style={{ width: "80px" }}
                onChange={(e) =>
                  handleQuantityChange(
                    productId,
                    parseInt(e.target.value),
                    item.product.quantity
                  )
                }
              />

              {/* Total per item */}
              <Typography>${item.price * quantities[productId]}</Typography>

              {/* Remove Button */}
              <IconButton color="error" onClick={() => handleRemove(itemId)}>
                <Delete />
              </IconButton>
            </Box>
          );
        })}

        <Divider sx={{ my: 2 }} />

        {/* Subtotal */}
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="h6">Subtotal:</Typography>
          <Typography variant="h6">${totalCartPrice}</Typography>
        </Box>

        {/* Cart Actions */}
        <Box display="flex" justifyContent="space-between" mt={3}>
          <Button variant="outlined" color="error" onClick={handleClear}>
            Clear Cart
          </Button>
          <Box display="flex" gap={2}>
            <Button
              variant="contained"
              color="primary"
              disabled={!Object.values(editedItems).some(Boolean)}
              onClick={handleUpdateAll}
            >
              Update All
            </Button>
            <Button
              variant="contained"
              color="success"
              onClick={() => setCheckoutOpen(true)}
            >
              Checkout
            </Button>
          </Box>
        </Box>
      </Box>

      {/* ✅ Checkout Modal */}
      <Dialog open={checkoutOpen} onClose={() => setCheckoutOpen(false)}>
        <DialogTitle>Checkout</DialogTitle>
        <DialogContent>
          <RadioGroup
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
          >
            <FormControlLabel value="cash" control={<Radio />} label="Cash" />
            <FormControlLabel value="card" control={<Radio />} label="Card (Stripe)" />
          </RadioGroup>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCheckoutOpen(false)}>Cancel</Button>
          <Button
            variant="contained"
            color="success"
            onClick={handleCheckout}
            disabled={orderLoading}
          >
            {orderLoading ? "Processing..." : "Place Order"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
