import React from "react"
import { Link } from "gatsby"
import { GatsbyImage, getImage } from "gatsby-plugin-image";

const Card = ({ node }) => {
  if (!node) return null;
  const image = getImage(node.childMarkdownRemark.frontmatter.cover?.childImageSharp.gatsbyImageData);
  return (
    <Link to={`/article/${node.name}`} className="uk-link-reset">
      <div
        className="uk-card uk-card-default uk-card-hover uk-card-small uk-border-rounded "
        style={{
              maxWidth: "100%",
              aspectRatio: "1/1"
        }}
      >
        {image ? (<div className="uk-card-media-top">
          <GatsbyImage
            image={image}
            style={{
              maxWidth: "100%",  // 最大宽度不超过父容器
              aspectRatio: "16/9",  // 长宽比 16:9（宽:高）
              objectFit: "cover"  // 图片填充方式（可选，避免拉伸）
            }}
          />
        </div>) : null}
        <div className="uk-card-body">
          <div
            id="category" 
            className="uk-overflow-auto uk-flex uk-flex-row uk-grid-small"
            style={{
              maxWidth: "100%",
              aspectRatio: "6/1"
            }}
          >
            <div>
              <span>{node.childMarkdownRemark.frontmatter.category}</span>
            </div>
            {node.childMarkdownRemark.frontmatter.tags?.map((tag, index) => (
              <div>
                <span
                  key={index}
                  className="uk-badge uk-background-primary"
                >
                  {tag}
                </span>
              </div>
            ))}
          </div>
          <p id="title" className="uk-text-large uk-text-truncate">
            {node.childMarkdownRemark.frontmatter.title}
          </p>
        </div>
      </div>
    </Link>
  )
}

export default Card  