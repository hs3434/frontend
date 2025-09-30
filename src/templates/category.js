import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout" // 假设你有通用布局组件

export default function CategoryPage({ data, pageContext }) {
  const { category } = pageContext // 从页面上下文获取当前分类名
  const { allMarkdownRemark } = data // 从GraphQL获取该分类下的所有文章

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">分类：{category}</h1>
        
        {/* 文章列表 */}
        <div className="space-y-6">
          {allMarkdownRemark.nodes.length > 0 ? (
            allMarkdownRemark.nodes.map((post) => (
              <article key={post.id} className="border-b pb-4">
                <h2 className="text-xl font-semibold">
                  <Link to={post.fields.slug} className="hover:text-blue-600">
                    {post.frontmatter.title}
                  </Link>
                </h2>
                <p className="text-gray-600 text-sm mt-1">
                  发布于 {post.frontmatter.date}
                </p>
                <p className="mt-2 text-gray-700">
                  {post.excerpt}
                </p>
              </article>
            ))
          ) : (
            <p>该分类下暂无内容</p>
          )}
        </div>
        
        {/* 返回所有分类链接 */}
        <div className="mt-8">
          <Link to="/categories" className="text-blue-600 hover:underline">
            ← 查看所有分类
          </Link>
        </div>
      </div>
    </Layout>
  )
}

// GraphQL查询：获取当前分类下的所有文章
export const query = graphql`
  query ($category: String!) {
    allMarkdownRemark(
      filter: { frontmatter: { category: { eq: $category } } }
      sort: { frontmatter: { date: DESC } }
    ) {
      nodes {
        id
        excerpt(pruneLength: 150)
        fields {
          slug
        }
        frontmatter {
          title
          date(formatString: "YYYY-MM-DD")
        }
      }
    }
  }
`


