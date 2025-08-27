import { useForm,Head, Link } from '@inertiajs/react'
import React from 'react'
import { Pencil, Trash2 } from 'lucide-react' 

function Show({ post }) {
  const { delete: destroy } = useForm()

  const handleSubmit = (e) => {
    e.preventDefault()
    destroy(`/posts/${post.id}`)
  }

  

  return (
    <>
    <Head>
        <title>Blog Post</title>
        <meta head-key="description" name="description" content="Blog App" />
    </Head>
    <div className="w-1/2 mx-auto my-6 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-lg p-5 hover:shadow-xl transition-all">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="text-xs text-gray-400">
          <span>📅 Posted: </span>
          <span className="ml-1 text-amber-300 font-medium">
            {new Date(post?.created_at).toLocaleString()}
          </span>
        </div>

        <div className="flex items-center gap-5">
          <Link className="text-amber-300 hover:underline" href={`/posts/${post.id}/edit`}> <Pencil size={16} /></Link>
          <form onSubmit={handleSubmit}>
            <button
              type="submit"
              className="flex items-center gap-2 px-3 py-2 bg-red-500/90 text-white text-sm rounded-lg hover:bg-red-600 transition-all shadow-md hover:shadow-lg"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </form>
        </div>
      </div>

      {/* Body */}
      <p className="text-gray-100 leading-relaxed">{post?.body}</p>
    </div>

    </>
  )
}

export default Show
