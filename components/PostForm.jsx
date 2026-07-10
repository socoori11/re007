import React, {useState } from 'react'
import usePostStore from '../store/postStore'

const PostForm = () => {
    const [title, setTitle] = useState('')
    const [writer, setWriter] = useState('')
    const [content, setContent] = useState('')

    const addPost = usePostStore( (state) => state.addPost )


    // 입력값을 확인후 새 게시글 데이터를 전송한다. (등록)
    const submitB = () => {
        // error 체크
        if(title.trim() === '' || writer.trim() === '' || content.trim() === ''){
            alert('모든 내용을 다 입력하셔야 합니다')
            return
        }

        // 등록
        const newPost = {
            title : title,
            writer : writer,
            content : content
        }

        //게시글 추가
        addPost(newPost)

        // 등록후 입력칸은 비워준다.
        setTitle('')
        setWriter('')
        setContent('')
    }


  return (
    <div>
       <h3>글쓰기</h3>
       <input type='text' placeholder='제목입력' value={title}
         onChange={ (e)=>{
            setTitle(e.target.value)
         }} />
        <input type='text' placeholder='작성자입력' value={writer}
         onChange={ (e)=>{
            setWriter(e.target.value)
         }} />
         <textarea type='text' placeholder='글내용입력' value={content}
         onChange={ (e)=>{
            setContent(e.target.value)
         }} />
        <button onClick={submitB}>등록</button>
    </div>
  )
}

export default PostForm
