import { useGetProductsQuery } from "../../entities/product/api/ProductApi";
import { ProductList } from "../../features/product/ui/ProductList";

export function CatalogPage(){
    const { data: products = [], isLoading, isError } = useGetProductsQuery()
    return (
        <section>
            <ProductList products={products} />
            { isLoading && 
                <h1>Завантаження товарів...</h1>
            }
            { isError && 
                <h1>Не вдалося завантажити товари</h1>
            }
        </section>
    )
}