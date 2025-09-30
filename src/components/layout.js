import React from "react"  
import PropTypes from "prop-types"

import Nav from "./nav" 
import Seo from "./seo"

const Layout = ({ title, children }) => {  
  return (
    <>
      <Seo title={title} />
      {/* <Nav /> */}
      <main>{children}</main>
    </>
  )
}

Layout.propTypes = {  
  children: PropTypes.node.isRequired,
}

export default Layout 