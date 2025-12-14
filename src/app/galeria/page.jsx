import database from "@/database/database";
import Link from "next/link";
import styles from "./galeria.module.css"; 

const BOOKS_PER_PAGE = 10;


export default async function Galeria({ searchParams }) {
 
  const pageParam = searchParams?.page;
  const currentPage = Number(pageParam) || 1;
  const offset = (currentPage - 1) * BOOKS_PER_PAGE;

  
  const booksQuery = `
    SELECT title, image 
    FROM books
    ORDER BY title ASC
    LIMIT $1 OFFSET $2
  `;
  
  const countQuery = "SELECT COUNT(*) FROM books";
  

  try {
    
    const [booksResponse, countResponse] = await Promise.all([
      database.query(booksQuery, [BOOKS_PER_PAGE, offset]),
      database.query(countQuery),
    ]);

    const books = booksResponse.rows;
    const totalBooks = Number(countResponse.rows[0].count);
    const totalPages = Math.ceil(totalBooks / BOOKS_PER_PAGE);

    const hasPreviousPage = currentPage > 1;
    const hasNextPage = currentPage < totalPages;

    
    const renderPaginationLink = (page, label, isEnabled) => {
      const className = isEnabled ? styles.paginationLink : styles.paginationDisabled;

      if (!isEnabled) {
        return <span className={className}>{label}</span>;
      }

      return (
        <Link href={`/galeria?page=${page}`} className={className}>
          {label}
        </Link>
      );
    };

    return (
      <div className={styles.galeriaContainer}>
         <div className={styles.galeriaHeader}>
          <h1>Galeria de Livros</h1>
          <Link href="/" className={styles.backButton}>
            Voltar
          </Link>
        </div>

        <div className={styles.booksGrid}>
          {books.map(book => (
            <div key={book.title} className={styles.bookCard}>
              <img 
                src={book.image} 
                className={styles.bookImage}
                alt={book.title}
              />
              <p className={styles.bookTitle}>{book.title}</p>
            </div>
          ))}
        </div>
       
        {totalPages > 1 && (
          <div className={styles.paginationControls}>
            {renderPaginationLink(currentPage - 1, '← Página Anterior', hasPreviousPage)}

            <p className={styles.paginationInfo}>Página {currentPage} de {totalPages}</p>

            {renderPaginationLink(currentPage + 1, 'Próxima Página →', hasNextPage)}
          </div>
        )}
      </div>
    );
  } catch (error) {
    console.error("Erro ao carregar galeria:", error);
    return (
      <div className={styles.galeriaContainer}>
        <h1>Erro ao carregar Galeria</h1>
        <p>Não foi possível conectar ao banco de dados ou executar a consulta.</p>
        <p>Detalhes: {error instanceof Error ? error.message : "Erro desconhecido"}</p>
      </div>
    );
  }
}
