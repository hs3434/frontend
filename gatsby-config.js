require("dotenv").config({  
  path: `.env.${process.env.NODE_ENV}`,
})

module.exports = {  
  siteMetadata: {
    title: "My super blog",
    description: "Gatsby blog with Strapi",
    author: "Strapi team",
  },
  plugins: [
    "gatsby-plugin-react-helmet",
    "gatsby-transformer-sharp",
    "gatsby-plugin-sharp",
    "gatsby-plugin-image",
    "gatsby-plugin-offline",
    {
      resolve: `gatsby-transformer-remark`,
      options: {
        plugins: [
          {
            resolve: `gatsby-remark-images`,
            options: {
              // 图片的最大宽度（根据你的布局调整）
              maxWidth: 800,
              // 图片加载模式（懒加载）
              loading: `lazy`,
              // 显示图片标题（从 Markdown 图片的 alt 文本获取）
              showCaptions: true,
              // 图片周围的空白
              wrapperStyle: `margin-bottom: 1.0725rem;`,
            },
          },
          {
            resolve: `gatsby-remark-katex`,
            options: {
              // 可选配置
              strict: `ignore` // 忽略无效的LaTeX语法
            }
          },
          // 流程图支持 (mermaid)
          {
            resolve: `gatsby-remark-mermaid`,
            options: {
              // 可选配置
              language: `mermaid`, // 代码块语言标识
              theme: `default` // 图表主题 (default, dark, neutral)
            }
          },
        ],
      },
    },
    {
      resolve: `gatsby-source-filesystem`,
      options: {
        name: `blog`,
        path: `${__dirname}/posts`, // 本地博客文件夹路径（自行修改）
      },
    },
    {
      resolve: `gatsby-plugin-manifest`,
      options: {
        name: "gatsby-starter-default",
        short_name: "starter",
        start_url: "/",
        background_color: "#663399",
        theme_color: "#663399",
        display: "minimal-ui",
        icon: "src/images/gatsby-icon.png"  
      },
    },
  ],
}