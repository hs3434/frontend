import React from "react"  
import Card from "./card"

const Articles = ({ nodes }) => {  
  return (
    <div>
      <div className="uk-grid uk-grid-match uk-grid-small uk-child-width-1-4 uk-child-width-1-5@l uk-child-width-1-4@m uk-child-width-1-3@s" data-uk-grid>
        {nodes.map((node, i) => {
          return (
            <div> 
              <Card node={node} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Articles 