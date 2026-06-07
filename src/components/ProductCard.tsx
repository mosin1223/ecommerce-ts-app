import react from 'react';

type ProductProps = {
    id : number;
    name : string;
    price : number;
    onAddToCart : (id : number) => void;
};

const ProductCard : React.FC<ProductProps> = ({id, name, price, onAddToCart}) => {
    return (
        <div className="product-card">
        <h2>{name}</h2>
        <p>Price: ₹{price}</p>
        <button onClick={() => onAddToCart(id)}>Add to Cart</button>
        </div>
    );
};