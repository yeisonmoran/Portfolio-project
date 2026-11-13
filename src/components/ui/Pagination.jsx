export function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <nav className="pagination" aria-label="Paginación de proyectos">
      <button
        type="button"
        className="pagination__button"
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
      >
        Anterior
      </button>

      <ol className="pagination__pages">
        {pages.map((pageNumber) => (
          <li key={pageNumber}>
            <button
              type="button"
              className="pagination__button pagination__button--page"
              onClick={() => onChange(pageNumber)}
              aria-current={pageNumber === page ? 'page' : undefined}
              aria-label={`Ir a la página ${pageNumber}`}
            >
              {pageNumber}
            </button>
          </li>
        ))}
      </ol>

      <button
        type="button"
        className="pagination__button"
        onClick={() => onChange(page + 1)}
        disabled={page === totalPages}
      >
        Siguiente
      </button>
    </nav>
  )
}
