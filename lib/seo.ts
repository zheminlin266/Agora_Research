import type { ArticleContentEntry } from "./content-manifest";

export const siteUrl = "https://agora.zhemin.ltd";

const author = {
  "@type": "Person",
  "@id": "https://www.zhemin.ltd/#person",
  name: "Zhemin Lin",
  alternateName: "Zhemin",
  url: "https://www.zhemin.ltd/",
  sameAs: [
    "https://x.com/zheminlin",
    "https://github.com/zheminlin266",
    "https://www.linkedin.com/in/zhemin-lin-47b721169",
    "https://www.xiaohongshu.com/user/profile/5c15276d0000000006036713",
  ],
};

export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: "Agora Equity Research",
      inLanguage: "zh-CN",
      publisher: { "@id": author["@id"] },
    },
    author,
  ],
};

export function getArticleStructuredData(
  article: Pick<ArticleContentEntry, "href" | "articleTitle" | "description">,
) {
  const url = new URL(article.href, siteUrl).href;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: article.articleTitle.zh,
    description: article.description,
    inLanguage: "zh-CN",
    author: { "@id": author["@id"] },
    isPartOf: { "@id": `${siteUrl}/#website` },
  };
}

export function serializeStructuredData(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
