
import styles from "./page.module.css";
import database from "@/database/database";
import Link from "next/link";

export default async function Home() {
  const sql = `
    SELECT 
      b.id, 
      b.title, 
      b.image,
      a.name as author_name
    FROM books b
    LEFT JOIN authors a ON b.author_id = a.id
    ORDER BY b.id ASC
    LIMIT 3; /* Limita a 6 livros em destaque */
  `;

  const response = await database.query(sql);
  const books = response.rows;

  return (
    
    <div className={styles.page}>
      <h1>📚 BookStore</h1>
      
      
      <div className={styles.headerRow}>
        <p className={styles.featuredTitle}>Livros em destaque</p>
        <Link href="/galeria" className={styles.galleryButton}>
          Ver Prateleira
        </Link>
      </div>

      <div className={styles.cardsWrapper}>

        {books.map(book => (
          <Link
            key={book.id}
            href={`/book?id=${book.id}`}
            className={styles.card}
          >
            <img src={book.image} alt={book.title} />
            <h2>{book.title}</h2>
            {book.author_name && <p>{book.author_name}</p>}
          </Link>
        ))}
      </div>
    </div>
  );
}
