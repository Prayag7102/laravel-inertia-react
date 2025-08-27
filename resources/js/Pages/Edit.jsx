import * as Form from '@radix-ui/react-form'
import { AlertCircle } from 'lucide-react'
import { Head, useForm, usePage } from '@inertiajs/react'
import React from 'react'

function Edit({post}) {
  const { data, setData, put, processing, errors } = useForm({
    body: post.body,
  })

  const {component} = usePage();


  function handleSubmit(e) {
    e.preventDefault()
    put(`/posts/${post.id}`)
  }

  return (
    <>
    <Head>
        <title>{component}</title>
        <meta head-key="description" name="description" content="Blog App" />
      </Head>
    <div className="mt-6 flex justify-center">
      
      <div className="w-full max-w-lg rounded-2xl p-8
        bg-white/10 backdrop-blur-2xl border border-white/20
        shadow-2xl shadow-black/30">
        
        <h3 className="text-3xl font-extrabold text-white text-center mb-6 drop-shadow-md">
          Edit a post
        </h3>

        <Form.Root onSubmit={handleSubmit} className="space-y-6">
          
          <Form.Field name="body" className="flex flex-col space-y-2">
            <Form.Label className="text-white/90 text-lg font-semibold">
              Post Content
            </Form.Label>
            <Form.Control asChild>
              <textarea
                value={data.body}
                onChange={(e) => setData("body", e.target.value)}
                className={`w-full p-4 rounded-xl border focus:outline-none 
                  text-gray-900 placeholder-gray-600 resize-none
                  bg-white/20 backdrop-blur-lg 
                  shadow-inner
                  ${errors.body ? "border-red-400" : "border-white/30"}`}
                rows={5}
                placeholder="What's on your mind?"
              />
            </Form.Control>
            {errors.body && (
              <div className="flex items-center gap-2 text-red-300 text-sm">
                <AlertCircle size={18} /> {errors.body}
              </div>
            )}
          </Form.Field>

          <Form.Submit asChild>
            <button
              disabled={processing}
              className="w-full py-3 px-4 rounded-xl font-semibold
                bg-white/20 border border-white/30
                text-white shadow-lg backdrop-blur-lg
                hover:bg-white/30 hover:scale-[1.02]
                transition-all duration-200 disabled:opacity-50"
            >
              {processing ? "Submitting..." : "Submit"}
            </button>
          </Form.Submit>
        </Form.Root>
      </div>
    </div>
    </>
  )
}

export default Edit
