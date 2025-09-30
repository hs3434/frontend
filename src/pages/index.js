import React from "react"  
import { graphql } from "gatsby"

import Layout from "../components/layout"  
import ArticlesComponent from "../components/articles"

import "../assets/css/main.css"

const IndexPage = ({ data }) => {
  return (
    <Layout>
      <div className="uk-section">
        <div className="uk-container uk-container-large">
            <h1>Blog</h1>
            <ArticlesComponent nodes={data.allFile.nodes} />
          </div>
      </div>
    </Layout>
  )
}

export default IndexPage

export const query = graphql`
{
  allFile(filter: {ext: {eq: ".md"}}) {
    nodes {
      name
      childMarkdownRemark {
        frontmatter {
          title
          category
          tags
          cover {
            childImageSharp {
              gatsbyImageData
            }
          }
        }
      }
    }
  }
}
`