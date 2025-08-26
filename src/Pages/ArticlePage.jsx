import React from 'react'
import { useParams } from 'react-router-dom'
import Article from '../Components/Article'


const ArticlePage = () => {
    const { id } = useParams();
  return (
    <Article articleId={id}/>
  )
}

export default ArticlePage