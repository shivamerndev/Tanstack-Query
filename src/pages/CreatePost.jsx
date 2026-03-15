import Navbar from "../components/Navbar"
import usePostData from "../hooks/usePost"

const CreatePost = () => {

    const { createPosts } = usePostData()
    const {mutate} = createPosts()

    const handleForm = async (e) => {
        e.preventDefault()
        let formData = new FormData(e.target)
        let obj = Object.fromEntries(formData)
        mutate(obj)
        e.target.reset()
    }   

    return (
        <div className="flex flex-col gap-4 bg-black h-screen w-full text-white">
            <Navbar />
            <form className="flex flex-col gap-4 px-8 mt-8 text-white" onSubmit={handleForm}>
                <input required className="border p-2 rounded" type="text" placeholder="Name" name="name" />
                <input required className="border p-2 rounded" type="text" placeholder="Post" name="post" />
                <button className="px-4 py-1 cursor-pointer rounded bg-blue-500 text-white w-fit" type="submit">Create</button>
            </form>
        </div>
    )
}

export default CreatePost;