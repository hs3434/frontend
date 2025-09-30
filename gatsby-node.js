/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */

/**
 * @type {import('gatsby').GatsbyNode['createPages']}
 */
const path = require("path");

// 辅助函数：解析多级分类（如 "技术/前端/React" → [{name: "技术"}, {name: "前端"}, {name: "React"}]）
const parseCategories = (category) => {
  if (!category) return [];
  if (Array.isArray(data)) {
    return category.map((name, index, arr) => ({
      name,
      slug: arr.slice(0, index + 1).join("-").toLowerCase(), // 生成唯一slug（如 "技术-前端-react"）
      fullPath: arr.slice(0, index + 1).join("/"), // 完整路径（如 "技术/前端/React"）
      level: index + 1, // 层级（1=顶级，2=二级...）
      parent: index > 0 ? arr.slice(0, index).join("/") : null, // 父分类完整路径
    }));
  } else {
    return { name: category, slug: category, fullPath: category, level: 1, parent: null };
  }
};

// 2. 注册分类节点到Gatsby数据层
exports.sourceNodes = async ({ actions, graphql, createNodeId, createContentDigest }) => {
  const { createNode } = actions;

  // 2.1 查询所有文章的分类信息
  const result = await graphql(`
    query {
      allMarkdownRemark {
        nodes {
          frontmatter {
            category
          }
        }
      }
    }
  `);

  if (result.errors) throw result.errors;

  // 2.2 解析并去重所有分类
  const categoriesMap = new Map(); // 用fullPath作为key去重
  result.data.allMarkdownRemark.nodes.forEach(node => {
    const category = node.frontmatter.category;
    if (!category) return;

    // 解析当前文章的分类（支持字符串或数组）
    const parsedCategories = parseCategories(category);
    parsedCategories.forEach(cat => {
      if (!categoriesMap.has(cat.fullPath)) {
        categoriesMap.set(cat.fullPath, cat);
      }
    });
  });

  // 2.3 创建自定义GraphQL节点（类型为Category）
  Array.from(categoriesMap.values()).forEach(category => {
    createNode({
      ...category, // 包含name、slug、fullPath、level、parent字段
      id: createNodeId(`category-${category.fullPath}`), // 唯一ID
      internal: {
        type: "Category", // 节点类型（GraphQL查询时使用）
        contentDigest: createContentDigest(category), // 用于缓存的哈希值
      },
    });
  });
};

exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions
  const result = await graphql(
    `
      {
        allFile(filter: {ext: {eq: ".md"}}) {
          nodes {
            id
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
            }
          }
        }
      allMarkdownRemark {
        nodes {
          frontmatter {
            category
          }
        }
      }
      }
    `
  )

  if (result.errors) {
    throw result.errors
  }
  result.data.allMarkdownRemark.nodes.forEach((node) => {
    const categoryStr = node.frontmatter.category;
    if (!categoryStr) return;
    const categories = parseCategories(categoryStr);
    categories.forEach((cat) => {
      if (!allCategories.has(cat.fullPath)) {
        allCategories.set(cat.fullPath, cat);
      }
    });
  });
  Array.from(allCategories.values()).forEach((category) => {
    createPage({
      path: `/categories/${category.slug}`, // 页面路径（如 /categories/技术-前端-react）
      component: require.resolve("./src/templates/category.js"),
      context: {
        fullPath: category.fullPath, // 用于筛选该分类下的文章
        category: category, // 传递分类信息到模板
      },
    });
  });
  // Create blog articles pages.
  result.data.allFile.nodes.forEach((node, index) => {
    console.log("生成页面：", `/article/${node.name}  ${node.id}`);
    createPage({
      path: `/article/${node.name}`,
      component: require.resolve("./src/templates/article.js"),
      context: {
        id: node.id,
      },
    })
  })
}
