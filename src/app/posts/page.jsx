import PostCardComponent from "../../components/ui/card"
// import { Card } from "react-bootstrap"
import React from 'react'

export default function BlogPage() {
  return (
    <>
    <h1 className="text-center mt-5" style={{ fontSize: '32px'}}><b>All Post</b></h1>
    <PostCardComponent  />
    </>
  )
}
