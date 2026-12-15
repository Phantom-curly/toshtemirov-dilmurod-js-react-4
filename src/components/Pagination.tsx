type PaginationProps = {
    pages: number
    currentPage: number
    assignCurrentPage: (num: number) => void
}

function Pagination({
    pages,
    currentPage,
    assignCurrentPage,
}: PaginationProps) {
    const displayedPages = []
    let start = currentPage - 3
    let end = currentPage + 3
    if (start < 1) {
        end = end + Math.abs(1 - start)
        start = 1
    }
    if (end > pages) {
        start = start - (end - pages)
        end = pages
    }
    start = Math.max(1, start)

    function handlePrevClick() {
        assignCurrentPage(currentPage - 1)
    }

    function handleNextClick() {
        assignCurrentPage(currentPage + 1)
    }

    for (let i = start; i <= end; i++) {
        displayedPages.push(
            <li
                className={
                    i === currentPage
                        ? 'border border-[rgba(97,187,97,1)] bg-[rgba(97,187,97,1)] px-4 py-2 text-white'
                        : 'border border-[rgba(97,187,97,1)] px-4 py-2 text-[rgba(97,187,97,1)]'
                }
                key={i}
                onClick={() => assignCurrentPage(i)}
            >
                {i}
            </li>,
        )
    }

    return (
        <div className="mb-2 flex justify-center gap-2">
            {currentPage !== 1 && (
                <button
                    onClick={handlePrevClick}
                    className="border border-[rgba(97,187,97,1)] px-4 py-2 text-[rgba(97,187,97,1)]"
                >
                    {' '}
                    Prev{' '}
                </button>
            )}
            <ul className="flex">{displayedPages}</ul>
            {currentPage !== pages && (
                <button
                    onClick={handleNextClick}
                    className="border border-[rgba(97,187,97,1)] px-4 py-2 text-[rgba(97,187,97,1)]"
                >
                    {' '}
                    Next{' '}
                </button>
            )}
        </div>
    )
}

export default Pagination