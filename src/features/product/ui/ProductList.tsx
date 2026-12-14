import type { Product } from "../../../entities/product/model/types";
import { ProductCard } from "../../../entities/product/ui/ProductCard";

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