interface PaginationProps{
    page: number,
    totalPages: number,
    disabled?: boolean,
    onPageChange: (page: number) => void
}

export function Pagination({ page, totalPages, disabled, onPageChange }: PaginationProps
){
    if (totalPages === 1){
        return null
    }
    const start = Math.max(1, page - 2)
    const end = Math.min(totalPages, start + 4)
    const first = Math.max(1, end - 4)

    const pagesList = []
    for(let page = first; page <= end; page++){
        pagesList.push(page)
    }
    return(
        <nav>
            <button 
                disabled = {disabled || page === 1}
                onClick={() => onPageChange(page - 1)}
            >Назад</button>
            {pagesList.map((number) => {
                return (
                <button
                    key={number}
                    disabled = {disabled || page === number}
                    onClick={() => onPageChange(number)}
                >
                    {number}
                </button>)
            })}
            <button 
                disabled = {disabled || page >= totalPages}
                onClick={() => onPageChange(page + 1)}
            >Далi</button>
            <span>Сторінка {page} з {totalPages}</span>
        </nav>
    )
}