import React, { useEffect } from 'react'
import { Head, Link, usePage } from '@inertiajs/react'
import toast from 'react-hot-toast'

export default function Home({ user, posts }) {
  const { flash } = usePage().props;
  const { component} = usePage();

  useEffect(() => {
    if (flash?.message) {
      if (typeof flash.message === 'object') {
        toast[flash.message.type](flash.message.text)
      } else {
        toast(flash.message)
      }
    }
  }, [flash])

  return (
    <>
      <Head>
        <title>{component}</title>
        <meta head-key="description" name="description" content="Home Page" />
      </Head>

      <h1 className="text-2xl text-center font-bold text-white">
        Hello, {user}
      </h1>

      <div className="mt-5 space-y-4">
        {posts.data.map((post) => (
          <div
            key={post.id}
            className="p-4 rounded-lg bg-white/5 backdrop-blur-md border border-white/10 shadow-sm"
          >
            <div className="text-xs text-gray-400">
              <span>Posted On: </span>
              <span className="mx-2">
                {new Date(post.created_at).toLocaleTimeString()}
              </span>
            </div>
            <p className="text-white mt-2">{post.body}</p>
            <Link
              className="text-amber-300 hover:underline"
              href={`/posts/${post.id}`}
            >
              Read more
            </Link>
          </div>
        ))}

        {/* Pagination */}
        <div className="flex justify-center space-x-2 mt-4">
          {posts.links.map((link, index) =>
            link.url ? (
              <Link
                key={index}
                href={link.url}
                className={`px-3 py-1 rounded ${
                  link.active
                    ? 'bg-amber-500 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            ) : (
              <span
                key={index}
                className="px-3 py-1 rounded text-gray-500 cursor-not-allowed"
                dangerouslySetInnerHTML={{ __html: link.label }}
              />
            )
          )}
        </div>
      </div>
    </>
  )
}
