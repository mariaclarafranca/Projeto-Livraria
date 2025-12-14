import database from "@/database/database";
import Link from "next/link";
import styles from "./book.module.css"; // Importa o novo CSS Module

export default async function BookPage({ searchParams = {} }) {
  // Aguarda searchParams caso seja uma Promise (Next.js 15+)
  const params = await Promise.resolve(searchParams);
  const id = Number(params.id);

  if (!id) {
    return (
      <div className={styles.bookPage}>
        <h1>Nenhum livro selecionado</h1>
        <Link href="/">Voltar</Link>
      </div>
    );
  }

  try {
    const sql = `
      SELECT 
        b.id, 
        b.title, 
        b.year, 
        b.excerpt, 
        b.image,
        a.name as author_name
      FROM books b
      LEFT JOIN authors a ON b.author_id = a.id
      WHERE b.id = $1
    `;

    const response = await database.query(sql, [id]);
    const book = response.rows[0];

    if (!book) {
      return (
        <div className={styles.bookPage}>
          <h1>Livro não encontrado no banco</h1>
          <Link href="/">Voltar</Link>
        </div>
      );
    }

    return (
      <div className={styles.bookPage}>
        <h1>{book.title}</h1>

        <div className={styles.bookContent}>
          <img
            src={book.image ?? "/placeholder.jpg"}
            alt={book.title}
            className={styles.bookImage}
          />

          <div className={styles.bookDetails}>
            <p><strong>Autor:</strong> {book.author_name ?? "Desconhecido"}</p>
            <p><strong>Ano:</strong> {book.year ?? "N/A"}</p>
            {book.excerpt && <p className={styles.excerpt}>{book.excerpt}</p>}
          </div>
        </div>

        <Link href="/" className={styles.backLink}>← Voltar</Link>
      </div>
    );
  } catch (error) {
    console.error("Erro ao buscar livro:", error);
    return (
      <div className={styles.bookPage}>
        <h1>Erro ao carregar livro</h1>
        <p>Detalhes: {error instanceof Error ? error.message : "Erro desconhecido"}</p>
        <Link href="/">Voltar</Link>
      </div>
    );
  }
}
