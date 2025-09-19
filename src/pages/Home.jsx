import React from 'react'
import { Layout } from '../objects/Layout'
import { Feed } from '../objects/Feed'

const Home = () => {
  return (
    <div>
      <>
      <Layout>
                <Feed />
              </Layout> 
              {/* <InfiniteScroll/> */}
            </>
    </div>
  )
}

export default Home
