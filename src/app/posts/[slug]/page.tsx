import logger from "@/logger";
import { Post } from "@/types/Post";
import { remark } from "remark";
import html from "remark-html";

import styles from './page.module.css'
import { CardPost } from "@/components/CardPost";

async function getPostBySlug(slug: string) {
    const url = `http://localhost:3042/posts?slug=${slug}`;

    const response = await fetch(url).catch(error => {
        logger.error('Erro de rede: ' + error.message);
        return null;
    })
    if (!response || !response.ok) {
        logger.error('Ops, algo deu errado');
        return [];
    }
    logger.info('Post obtido com sucesso');

    const data = await response.json();
    if (data.length == 0) {
        return {}
    }

    const post = data[0]

    const processedContent = await remark()
        .use(html)
        .process(post.markdown);
    const contentHtml = processedContent.toString();

    post.markdown = contentHtml as string;

    return post;

}

const PagePost = async ({
    params,
}: {
    params: Promise<{ slug: string }>
}) => {

    const slug: string = (await params).slug as string || '';
    const post = await getPostBySlug(slug) as Post




    return (<div>
        <CardPost post={post} highlight />
        <h3 className={styles.subtitle}>Código:</h3>
        <div className={styles.code}>
            <div dangerouslySetInnerHTML={{ __html: post.markdown }} />
        </div>
    </div>)
}

export default PagePost;