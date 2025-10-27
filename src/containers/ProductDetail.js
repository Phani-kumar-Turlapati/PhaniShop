import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { selectedProduct, removeSelectedProduct } from "../redux/actions/productActions";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/actions/cartActions";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProductDetail = () => {
  const product = useSelector((state) => state.product);
  const { image, title, price, category, description } = product;
  const { productId } = useParams();
  const dispatch = useDispatch();

  // ✅ Fetch single product details
  const fetchProductDetail = async () => {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${productId}`);
      dispatch(selectedProduct(response.data));
    } catch (err) {
      console.log("Error fetching product:", err);
    }
  };

  useEffect(() => {
    if (productId && productId !== "") fetchProductDetail();
    return () => {
      dispatch(removeSelectedProduct());
    };
  }, [productId, dispatch]); // ✅ safe dependency array

  // ✅ Handle Add to Cart + Toast
  const handleAddToCart = () => {
    dispatch(addToCart(product));
    toast.success("✅ Added to Cart!", {
      position: "top-center",
      autoClose: 2000,
    });
  };

  return (
    <div className="ui grid container" style={{ marginTop: "80px" }}>
      <ToastContainer />
      {Object.keys(product).length === 0 ? (
        <div>...Loading</div>
      ) : (
        <div className="ui placeholder segment">
          <div className="ui two column stackable center aligned grid">
            <div className="middle aligned row">
              <div className="column lp">
                <img className="ui fluid image" src={image} alt={title} />
              </div>
              <div className="column rp" style={{ textAlign: "left" }}>
                <h1>{title}</h1>
                <h2>
                  <span className="ui teal tag label">${price}</span>
                </h2>
                <h3 className="ui brown block header">{category}</h3>
                <p>{description}</p>

                <button
                  className="ui primary huge button"
                  onClick={handleAddToCart}
                  style={{ marginTop: "15px" }}
                >
                  <i className="shop icon"></i> Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;





