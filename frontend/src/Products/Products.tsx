import React, { useEffect, useState } from "react";
import axios from "axios";

type Rating = {
    id: number;
    stars: number;
    userName: string;
    review: string;
};

type Product = {
    id: number;
    name: string;
    description: string;
    brand: string;
    price: number;
    ratings: Rating[];
    imageUrl?: string;
};

const emptyProducts: Product[] = [];

function Products() {
    const [products, setProducts] = useState<Product[]>(emptyProducts);

    useEffect(() => {
        axios
            .get<Product[]>(
                "https://project-blue-hammerhead-api-cub3ehaqdvfjhkcx.swedencentral-01.azurewebsites.net/catalog"
            )
            .then((response) => setProducts(response.data))
            .catch((error) => console.log(error));
    }, []);

    return (
        <div className="content">
            <ul className="products">
                {products.map((product) => (
                    <li key={product.id}>
                        <div className="product">
                            {product.imageUrl && (
                                <img
                                    className="product-image"
                                    src={product.imageUrl}
                                    alt={product.name}
                                />
                            )}
                            <div className="product-name">
                                <a href="product.html">{product.name}</a>
                            </div>
                            <div className="product-brand">
                                {product.brand}
                            </div>
                            <div className="product-price">
                                ${product.price.toFixed(2)}
                            </div>
                            <div className="product-rating">
                                {product.ratings.length > 0
                                    ? `${(
                                          product.ratings.reduce(
                                              (sum, rating) => sum + rating.stars,
                                              0
                                          ) / product.ratings.length
                                      ).toFixed(1)} Stars`
                                    : "No ratings"}{" "}
                                ({product.ratings.length} reviews)
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Products;