import React from "react";
import ProductCard from "./ProductCard";
import { Grid } from "@mui/material";

const ProductList = ({ products }) => {
  return (
    <Grid
      container
      spacing={2}
      sx={{ p: 2 }}
      justifyContent="center" // يخلي الكروت في النص
    >
      {products.map((product) => (
        <Grid
          item
          key={product._id || product.id} // يدعم الحالتين
          xs={12}   // موبايل: كارد واحد
          sm={6}    // تابلت: 2 كروت
          md={4}    // لابتوب: 3 كروت
          lg={3}    // شاشات كبيرة: 4 كروت
          xl={2.4}  // شاشات عريضة جداً: 5 كروت
        >
          <ProductCard product={product} />
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductList;
