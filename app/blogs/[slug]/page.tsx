import { getBlogBySlug } from "@/lib/blog-service"
import { notFound } from "next/navigation"

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const blog = await getBlogBySlug(params.slug)

  if (!blog) {
    notFound()
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(blog.createdAt).toLocaleDateString()}
            </span>
            <span className="text-xs bg-blue-100 dark:bg-blue-900 text-primary dark:text-blue-300 px-2 py-1 rounded-full">
              {blog.category}
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-6">{blog.title}</h1>
          {blog.coverImage && (
            <div className="relative h-80 w-full mb-8">
              <img
                src={blog.coverImage || "/placeholder.svg"}
                alt={blog.title}
                className="h-full w-full object-cover rounded-lg"
              />
            </div>
          )}
        </div>

        <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: blog.content }} />

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <h3 className="text-xl font-bold mb-4">Share this article</h3>
          <div className="flex gap-4">
            <button className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary">
              Twitter
            </button>
            <button className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary">
              Facebook
            </button>
            <button className="text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary">
              LinkedIn
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
