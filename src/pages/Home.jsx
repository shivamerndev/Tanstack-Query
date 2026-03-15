import usePostData from '../hooks/usePost.js'
import Navbar from '../components/Navbar'

const Home = () => {

    const { getPosts, updatePosts, deletePosts } = usePostData()
    const { data, isLoading, error } = getPosts()
    const { mutate: deletePost } = deletePosts()
    const { mutate: updatePost } = updatePosts()


    return (
        <div className='bg-black h-screen p-4 w-full text-white'>
            <Navbar />
            {isLoading && <p>Loading...</p>}
            {error && <p>Error: {error.message}</p>}
            <div className='flex gap-4 flex-wrap mt-8 px-8'>
                {data && data.data.map((post) => (<div className='border space-x-4    flex-1 rounded p-4 shadow-lg   ' key={post.id}>
                    <h2>{post.name}</h2>
                    <p>{post.post}</p>
                    <div className='flex gap-4 mt-4'>
                        <button className='bg-red-500 text-white px-4 py-1 cursor-pointer rounded' onClick={() => deletePost(post.id)}>Delete</button>
                        <button className='bg-amber-500 text-white px-4 py-1 cursor-pointer rounded' onClick={() => updatePost({ id: post.id, data: { name: "Anshu Sir", post: "Updated Post" } })} >Update</button>
                    </div>
                </div>
                ))}
            </div>
        </div>
    )
}

export default Home;