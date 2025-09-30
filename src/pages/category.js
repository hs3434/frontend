import React from "react"
import { graphql, Link } from "gatsby"
import Layout from "../components/layout"

export default function CategoriesPage({ data }) {
  // 从GraphQL获取所有分类及其文章数量
  const categories = data.allMarkdownRemark.group

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">所有分类</h1>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div 
              key={category.fieldValue} 
              className="border p-4 rounded-lg hover:shadow-md transition-shadow"
            >
              <Link to={`/categories/${category.fieldValue}`} className="block">
                <h2 className="text-xl font-semibold mb-2">
                  {category.fieldValue}
                </h2>
                <p className="text-gray-600">
                  {category.totalCount} 篇文章
                </p>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  )
}

// GraphQL查询：按分类分组并统计文章数量
export const query = graphql`
  query {
    allMarkdownRemark {
      group(field: frontmatter___category) {
        fieldValue # 分类名称
        totalCount # 该分类下的文章数量
      }
    }
  }
`