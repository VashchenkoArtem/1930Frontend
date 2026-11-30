import { ProductCard } from "../../../entities/product/ui/ProductCard";
import type { Product } from "../model/types";

interface ProductListProps{
    products: Product[];
}

export function ProductList(props: ProductListProps){
    const { products } = props;

    return(
        <div>
            {products.map((product) => {
                return(
                    <ProductCard product={product}/>
                )
            })}
        </div>
    )
}