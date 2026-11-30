import type { Product } from "../../../features/product/model/types"

interface ProductCardProps{
    product: Product
}

export function ProductCard(props: ProductCardProps) {
    const { product } = props
    return(
        <div>
            <p>{ product.name }</p>
            <p>{ product.price }</p>
            <p>{ product.category.name }</p>
        </div>
    )
}