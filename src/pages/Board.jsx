import React, { useEffect } from 'react'
import PostForm from '../components/PostForm'
import PostList from '../components/PostList'
import usePostStore from '../store/postStore'

const Board = () => {
  const fetchPosts = usePostStore((state) => state.fetchPosts)

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  return (
    <main>
        <h2>React CRUD 게시판 </h2>
        {/* 새 게시글 입력 */}
        <PostForm />

        {/* 게시글 전체 목록 */}
        <PostList />
    </main>
  )
}

export default Board
