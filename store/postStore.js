import {create} from 'zustand'

const usePostStore = create( (set) => ({
    posts: [
        { id : 2, title : "두번째 글", writer : "관리자", content : "두번째 글입니다"},
        { id : 1, title : "CRUD 게시 첫번째 글", writer : "관리자", content : "상세보기, 수정, 삭제 기능이 있습니다"},        
    ],

   addPost: (newPost) => {
    // set()함수는 수정하는 함수이다. state는 수정하기 전의 상태
        set( (state) => { 
            const nextId = state.posts.length === 0 ? 1 
            : Math.max(...state.posts.map( (item) => item.id) ) + 1

            return{
                posts: [
                     { ...newPost, id:nextId },
                       ...state.posts
                ]
            }
        })
   },

   deletePost: (id) => {
        set( (state) =>({
               posts: state.posts.filter((item) => item.id !== id )
        }))
   },

  updatePost: (updatePost) =>{
    set((state) =>({
        posts:state.posts.map((item)=>{
            if(item.id === updatePost.id){
                return updatePost
            }
            return item
        })
    }))
  }

}))  


export default usePostStore









/* 
 - zustand :: 전역(모든 컴포넌트) 상태(state)를 관리하는 라이브러리
 유사 라이브러리 ::
 - Redux Toolkit(RTK) : 대형 프로젝트에서에서 사용됨
 단점 : 학습하기 매우 어려움
 - Context API : 소형프로젝트에서 사용됨

 하나의 컴퍼넌트 에서 상태관리
 const [count, setCount] = useState(0)
 setCount(10);
 <h1>{count}</h1>


 전체 컴퍼넌트 관리(zustand)
 초기설정
 counst useStore = create( (set)=> ({
    count : 0,
    str :''
 }))

 값 수정
 set({
    count : 10,
    str :'안녕하세요'
 })

 값 사용
  const count = useStore( (state) => state.count )
  const str = useStore( (state) => state.str )

  <h1>{count}</h1>
  <h2>{str}</h2>
*/