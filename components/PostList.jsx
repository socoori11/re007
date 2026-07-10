import React from 'react'
import { Link } from 'react-router-dom'
import usePostStore from '..//store/postStore'

const PostList = () => {
    const posts = usePostStore( (state) => state.posts )
    const deletePost = usePostStore( (state) => state.deletePost )

    
  return (
    <section>
       <h3>게시판 목록</h3>
       {
          posts.length === 0 ? (<h3>등록된 게시글이 없습니다</h3>) : (
            <table>
                <thead>
                    <tr>
                        <th>번호</th>
                        <th>제목</th>
                        <th>작성자</th>
                        <th>비고</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        posts.map( (item) => {
                            return (
                                <tr key={item.id}>
                                    <td>{item.id}</td>
                                    <td><Link to={`/detail/${item.id}`}>{item.title}</Link></td>
                                    <td>{item.writer}</td>
                                    <td>
                                        <Link to={`/detail/${item.id}`}>수정</Link>
                                        <button onClick={() =>{ deletePost(item.id)}}>삭제</button>
                                    </td>
                                </tr>
                            )
                        })
                    }
                </tbody>
            </table>
          )
       }
    </section>
  )
}

export default PostList
