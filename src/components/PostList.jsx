import React from 'react'
import { Link } from 'react-router-dom'
import usePostStore from '../store/postStore'
import useAuthStore from '../store/authStore'


const PostList = () => {
    const user = useAuthStore((state) => state.user)
    const posts = usePostStore( (state) => state.posts )
    const deletePost = usePostStore( (state) => state.deletePost )
    const loading = usePostStore((state) => state.loading)
    const error = usePostStore( (state) => state.error)

     
  return (
    <section style={{ margin:"0 auto"}}>
       <h3 style={{ marginTop:"20px"}}>게시판 목록</h3>
       { error && <p>{error}</p>}
       { loading && <p>불러오는 중입니다</p>}
       {
          posts.length === 0  && !loading ? (<h3>등록된 게시글이 없습니다</h3>) : (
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
                        posts.map( (item, index) => {
                            const isOwner = user?.uid === item.uid
                            return (
                                <tr key={item.id}>
                                    <td>{index + 1}</td>
                                    <td><Link to={`/detail/${item.id}`}>{item.title}</Link></td>
                                    <td>{item.writer}</td>
                                    <td>
                                        { isOwner ? (
                                            <>
                                                <Link to={`/detail/${item.id}`}>수정</Link>
                                                <button onClick={() =>{ deletePost(item.id)}}>삭제</button>
                                            </>
                                        ) : (
                                            <span>읽기</span>
                                        )
                                        }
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
