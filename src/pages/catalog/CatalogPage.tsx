import { useSearchParams } from "react-router";
import { ProductList } from "../../features/product/ui/ProductList";
import { useGetProductsQuery } from "../../entities/product/api/ProductApi";
import { Pagination } from "../../features/product/ui/Pagination";

export function CatalogPage(){
    const [ searchParams, setSearchParams ] = useSearchParams() 
     
    const rawPage = searchParams.get('page')
    const parsedPage = Number(rawPage)
    const page = rawPage !== null && 
        Number.isInteger(parsedPage) && parsedPage >= 1 && parsedPage <= 1000
        ? parsedPage : 1
        
    const rawCategoryId = searchParams.get('categoryId')
    const parsedCategoryId = Number(rawCategoryId)
    const categoryId = rawCategoryId !== null && 
        Number.isInteger(parsedCategoryId) && parsedCategoryId > 0
        ? parsedCategoryId : undefined
    
    const { currentData, isFetching } = useGetProductsQuery({ page, take: 2, categoryId })
    function changePage(nextPage: number){
        const nextParams = new URLSearchParams(searchParams)
        if(nextPage === 1){
            nextParams.delete('page')
        } else {
            nextParams.set('page', String(nextPage))
        }
        setSearchParams(nextParams)
    }
    if (!currentData){
        return(
            <p>Завантаження товарів...</p>
        )
    }
    const { data, pagination } = currentData
    return (
        <section>
            <h1>Каталог товарів</h1>
            <p>Знайдено товарів: {pagination.total}</p>
            { data.length > 0 
                ? <ProductList products={data} />
                : pagination.total === 0 ?
                    <p>У каталозі немає товарів</p>
                    :
                    <div>
                        <p>На цій сторонці немає товарів</p>
                        <button onClick={() => changePage(1)}>Перейти до першої сторінки</button>
                    </div>
            }
            { data.length > 0 && (
                <Pagination
                    page={pagination.page}
                    totalPages={pagination.totalPages}
                    disabled={isFetching}
                    onPageChange={changePage}
                />
            )}
        </section>
    )
}