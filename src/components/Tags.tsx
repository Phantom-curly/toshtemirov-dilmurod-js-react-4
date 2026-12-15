function Tags() {
    return (
        <div className="rounded-xl border border-gray-300 bg-white px-4 py-4 shadow-sm">
            <p className="mb-3 text-xl font-bold text-[rgba(97,187,97,1)]">
                Popular tags
            </p>
            <ul className="flex flex-wrap gap-2 text-gray-500">
                <li className="cursor-pointer rounded-xl border border-gray-400 px-4 transition-colors hover:border-[rgba(97,187,97,1)] hover:text-[rgba(97,187,97,1)]">
                    One
                </li>
                <li className="cursor-pointer rounded-xl border border-gray-400 px-4 transition-colors hover:border-[rgba(97,187,97,1)] hover:text-[rgba(97,187,97,1)]">
                    Something
                </li>
                <li className="cursor-pointer rounded-xl border border-gray-400 px-4 transition-colors hover:border-[rgba(97,187,97,1)] hover:text-[rgba(97,187,97,1)]">
                    English
                </li>
                <li className="cursor-pointer rounded-xl border border-gray-400 px-4 transition-colors hover:border-[rgba(97,187,97,1)] hover:text-[rgba(97,187,97,1)]">
                    Chinese
                </li>
                <li className="cursor-pointer rounded-xl border border-gray-400 px-4 transition-colors hover:border-[rgba(97,187,97,1)] hover:text-[rgba(97,187,97,1)]">
                    French
                </li>
            </ul>
        </div>
    )
}

export default Tags