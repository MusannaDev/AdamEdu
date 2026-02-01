import React, { ChangeEvent, useEffect, useState } from "react";
import { Badge, Button, Container, Input, PaginationItem } from "@mui/material";
import { Box, Stack } from "@mui/material";
import MonetizationOnIcon from "@mui/icons-material/MonetizationOn";
import SearchIcon from "@mui/icons-material/Search";
import Pagination from "@mui/material/Pagination";
import ArrowBackIcon from "@mui/icons-material/ArrowBack"
import ArrowForwardIcon  from "@mui/icons-material/ArrowForward";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";

import { useDispatch } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { setProducts } from "./slice";
import { Product, ProductInquiry } from "../../../lib/types/product";

import { useSelector } from "react-redux";
import { createSelector } from "reselect";
import { retrieveProducts } from "./selector";
import ProductService from "../../services/ProductService";
import { ProductCollection } from "../../../lib/enums/product.enum";
import { serverApi } from "../../../lib/config";
import { useHistory } from "react-router-dom";
import { CartItem } from "../../../lib/types/search";

/* REDUX SLICE & SELECTOR */
const actionDispatch = (dispatch: Dispatch) => ({
  setProducts: (data: Product[]) => dispatch (setProducts(data)),
});

const productsRetriever = createSelector(retrieveProducts, (products) => ({ products }));

interface ProductsProps {
  onAdd: (item: CartItem) => void;
}

export default function Products(props: ProductsProps) {
  const { onAdd } = props;
  const {setProducts} = actionDispatch(useDispatch());
  const { products } = useSelector(productsRetriever); // REDUX selector
  const [ productSearch, setProductSearch ] = useState<ProductInquiry>({
    page: 1,
    limit: 8,
    order: "createdAt",
    productCollection: ProductCollection.DISH,
    search: "",
  });

  const [ searchText, setSearchText ] = useState<string>("");
  const history = useHistory();

  useEffect(() => {

    const product = new ProductService();
    product
      .getProducts(productSearch) // target object => productSearch
      .then((data) => setProducts(data)) // REDUX => slice
      .catch(err => console.log(err))
  }, [productSearch]);

  useEffect(() => {
    if(searchText === "") {
      productSearch.search = "";
      /* setProductSearch({ ...productSearch }) */
    }
  }, [searchText]);

  /* HANDLERS */

  const searchCollectionHandler = (collection: ProductCollection) => {
    productSearch.page = 1;
    productSearch.productCollection = collection;
    setProductSearch({ ...productSearch });
  };

  const searchOrderHandler = (order: string) => {
    productSearch.page = 1;
    productSearch.order = order;
    setProductSearch({ ...productSearch });
  }

  const searchProductHandler = () => {
    productSearch.search = searchText;
    setProductSearch({ ...productSearch });
  }

  const paginationHandler = (e: ChangeEvent<any>, value: number) => {
    productSearch.page = value;
    setProductSearch({ ...productSearch });
  }

  const chooseDishHandler = (id: string) => {
    history.push(`/products/${id}`)
  }
  
  return(
    <div className="products">
      <Container>
        <Stack flexDirection={"column"} alignItems={"center"}>
          <Stack className="avatar-big-box">
            <Box className="top-text">
              Burak Restaurant 
            </Box>

            <Stack className="avatar-bottom-box">
              <input 
                type="search"
                className="single-search-input"
                name="singleResearch"
                placeholder="Type here" 
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onKeyDown={(e) => {
                  if(e.key === "Enter") searchProductHandler();
                }}
              />
              <Button 
                className="avatar-search-btn"
                variant="contained"
                endIcon= {<SearchIcon />}
                onClick={searchProductHandler}
              >
                Search 
              </Button>
            </Stack>
          </Stack>

          <Stack className="dishes-filter-section">
            <Stack className="dishes-filter-box">
              <Button
                variant="contained"
                color={productSearch.order === "createdAt" ? "primary" : "secondary"}
                className="order"
                onClick={() => searchOrderHandler("createdAt")}
              >
                New
              </Button>

              <Button
                variant="contained"
                color={productSearch.order === "productPrice" ? "primary" : "secondary"}
                className="order"
                onClick={() => searchOrderHandler("productPrice")}
              >
                Price
              </Button>
              <Button
                variant="contained"
                color={productSearch.order === "productViews" ? "primary" : "secondary"}
                className="order"
                onClick={() => searchOrderHandler("productViews")}
              >
                Views
              </Button>
            </Stack>
          </Stack>

          <Stack className="list-category-section">
            <Stack className="product-category">
              <div className="product-filter-box">
                <Button
                  variant="contained"
                  color={
                    productSearch.productCollection === ProductCollection.OTHER
                      ? "primary"
                      : "secondary"
                  } 
                  onClick={() => searchCollectionHandler(ProductCollection.OTHER)}
                >
                  Other
                </Button>

                <Button
                  variant="contained"
                  color={
                    productSearch.productCollection === ProductCollection.DESERT 
                      ? "primary"
                      : "secondary"
                  }
                  onClick={() => searchCollectionHandler(ProductCollection.DESERT)}
                >
                  Dessert
                </Button>

                <Button
                  variant="contained"
                  color={
                    productSearch.productCollection === ProductCollection.DRINK 
                      ? "primary"
                      : "secondary"
                  }
                  onClick={() => searchCollectionHandler(ProductCollection.DRINK)}
                >
                  Drink
                </Button>

                <Button
                  variant="contained"
                  color={
                    productSearch.productCollection === ProductCollection.SALAD 
                      ? "primary"
                      : "secondary"
                  }
                  onClick={() => searchCollectionHandler(ProductCollection.SALAD)}
                >
                  Salad
                </Button>

                <Button
                  variant="contained"
                  color={
                    productSearch.productCollection === ProductCollection.DISH 
                      ? "primary"
                      : "secondary"
                  }
                  onClick={() => searchCollectionHandler(ProductCollection.DISH)}
                >
                  Dish
                </Button>
                
              </div> 
            </Stack>

            <Stack className="product-wrapper">
              {products.length !== 0 ? (
                products.map((product: Product) => {
                  const imagePath = `${serverApi}/${product.productImages[0]}`;
                  const sizeVolume 
                    = product.productCollection  === ProductCollection.DRINK 
                      ? product.productVolume + "litre" 
                      : product.productSize + " size"
                  return(
                    <Stack 
                      key={product._id} 
                      className="product-card" 
                      onClick={() => chooseDishHandler(product._id)}
                    >
                      <Stack
                        className="product-img"
                        sx={{backgroundImage: `url(${imagePath})`}}
                      >
                        <div className="product-size">{sizeVolume}</div>
                        <Button 
                          className="shop-btn"
                          onClick={(e) => {
                            onAdd({
                              _id: product._id,
                              quantity: 1,
                              name: product.productName,
                              price: product.productPrice,
                              image: product.productImages[0],
                            });
                            e.stopPropagation();
                          }}
                        >
                          <img 
                            src="/icons/shopping-cart.svg" 
                            style={{display: "flex"}} 
                          />
                        </Button>
                        <Button className="view-btn" sx={{ right: "36px" }}>
                          <Badge 
                            badgeContent={product.productViews} 
                            color="secondary"
                          >
                            <RemoveRedEyeIcon
                               sx={{
                                color: product.productViews === 0 ? "gray" : "white",
                              }}  
                            />
                          </Badge>
                        </Button>
                      </Stack>
                      <Box className="product-desc">
                        <span className="product-title">
                          {product.productName}
                        </span>
                        <div className="product-descs">
                          <MonetizationOnIcon />
                          {product.productPrice}
                        </div>
                      </Box>
                    </Stack> 
                  );
                })
              ) : (
                <Box className="no-data"> Popular products are not avialable!</Box>
              )}
            </Stack>
          </Stack>

          <Stack className="pagination-section">
            <Pagination 
              count={products.length !== 0
                 ? productSearch.page +1
                 : productSearch.page
              }
              page={productSearch.page}
              renderItem={(item) => (
                <PaginationItem 
                  components={{
                    previous: ArrowBackIcon,
                    next: ArrowForwardIcon,
                  }}
                  {...item}
                  color="secondary"
                />
              )}
              onChange={paginationHandler}
            />
          </Stack>
        </Stack>
      </Container>

      <div className="brands-logo">
        <Box className={"brands-logo-title"}>Our Family Brands</Box>

        <Stack className="restaurant-cards-frame">
          <Box className={"restaurant-cards"}>
            <img className="card-images" src="/img/gurme.webp" alt="" />
          </Box>
          <Box className={"restaurant-cards"}>
            <img className="card-images" src="/img/seafood.webp" alt="" />
          </Box>
          <Box className={"restaurant-cards"}>
            <img className="card-images" src="/img/sweets.webp" alt="" />
          </Box>
          <Box className={"restaurant-cards"}>
            <img className="card-images" src="/img/doner.webp" alt="" />
          </Box>
        </Stack>
      </div>

      <div className="address">
        <Container>
          <Stack className="address-area">
            <Box className={"title"}>Our Address</Box>
            <iframe 
              style={{marginTop: "60px"}} 
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11933.8!2d69.2299!3d41.3213!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDE5JzcyLjAiTiA2OcKwMTMnMDQuNSJF!5e0!3m2!1sen!2suz!4v1699999999999"
              width ="1320"
              height={"500"}
              referrerPolicy={"no-referrer-when-downgrade"}
            ></iframe>
          </Stack>
        </Container>
      </div>
    </div>
  )
}