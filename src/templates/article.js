import React from "react"  

import { GatsbyImage, getImage } from 'gatsby-plugin-image';

import Moment from 'react-moment';
import Layout from '../components/layout'; // 假设Layout组件路径
import "../assets/css/article.css"
import { graphql } from "gatsby"


const Article = ({ data }) => {
  const node = data.file
  const article = node.childMarkdownRemark;

  // 处理封面图数据，使用可选链操作符避免空值错误
  const coverImage = getImage(node.childMarkdownRemark.frontmatter.cover?.childImageSharp.gatsbyImageData);
  const title = article.frontmatter.title;
  const date = article.frontmatter.date;
  console.log(date)
  return (
    <Layout title={title}>
      <div className="uk-container uk-container-small">
        {/* 封面图区域 - 使用GatsbyImage优化 */}
        <div className="uk-height-medium uk-flex uk-flex-center uk-flex-middle uk-light">
          {coverImage ? (
            <GatsbyImage
              image={coverImage}
              className="uk-width-1-1 uk-height-1-1 uk-object-cover"
              layout="fullWidth"
            />
          ) : (
            // 当没有封面图时显示默认背景
            <div className="uk-width-1-1 uk-height-1-1 uk-background-muted uk-flex uk-flex-center uk-flex-middle">
            </div>
          )}
        </div>

        {/* 文章内容区域 */}
        <div className="uk-section">
          <div className="uk-container uk-container-small">
            <p className="main-title">{title}</p>
            <div className="post-content" dangerouslySetInnerHTML={{ __html: article.html }} />
      
            {date && (
              <p className="uk-text-meta uk-margin-top">
                发布于: <Moment format="MMM Do YYYY">{date}</Moment>
              </p>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Article;

export const query = graphql`
  query($id: String!) {
    file(id: {eq: $id}) {
      name
      childMarkdownRemark {
        frontmatter {
          title
          date
          cover {
            childImageSharp {
              gatsbyImageData
            }
          }
        }
        html
      }
    }
}
`