import { CardPost } from "@/components/CardPost";
import logger from "@/logger";
import { Post } from '@/types/Post';
import styles from './page.module.css';
import Link from "next/link";

async function getAllPosts(page: number) {
  const response = await fetch(`http://localhost:3042/posts?_page=${page}&_per_page=6`).catch(error => {
    logger.error('Erro de rede: ' + error.message);
    return null;
  })

  if (!response || !response.ok) {
    logger.error('Ops, algo deu errado');
    return [];
  }

  logger.info('Posts obtidos com sucesso');
  return response.json();
}

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const currentPage: number = parseInt((await searchParams)?.page as string) || 1;

  const {
    data: posts,
    prev,
    next
  }: {
    data: Post[],
    prev: string,
    next: string
  } = await getAllPosts(currentPage);

  return (
    <main className={styles.grid}>
      {posts.map(post => <CardPost key={post.id} post={post} />)}
      <div className={styles.links}>
        {prev && <Link href={`/?page=${prev}`}>Página Anterior</Link>}
        {next && <Link href={`/?page=${next}`}>Próxima página</Link>}
      </div>
    </main>
  );
}
