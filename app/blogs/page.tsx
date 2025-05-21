import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { getBlogs } from "@/lib/blog-service"

export default async function BlogsPage() {
  const blogs = await getBlogs()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto mb-16">
        <h1 className="text-4xl font-bold mb-6 text-center">TrustSend Blog</h1>
        <p className="text-xl text-center text-gray-700 dark:text-gray-300">
          Stay updated with the latest insights on P2P payment security, fraud prevention, and industry trends.
        </p>
      </div>

      {blogs.length === 0 ? (
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">No blog posts yet</h2>
          <p className="text-gray-600 dark:text-gray-400">Check back soon for new content!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <Card key={blog._id} className="overflow-hidden flex flex-col">
              <div className="relative h-48 w-full">
                <img
                  src={blog.coverImage || "/placeholder.svg?height=200&width=400"}
                  alt={blog.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <CardHeader className="pb-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </span>
                  <span className="text-xs bg-blue-100 dark:bg-blue-900 text-primary dark:text-blue-300 px-2 py-1 rounded-full">
                    {blog.category}
                  </span>
                </div>
                <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
              </CardHeader>
              <CardContent className="pb-2 flex-grow">
                <p className="text-gray-600 dark:text-gray-400 line-clamp-3">{blog.excerpt}</p>
              </CardContent>
              <CardFooter>
                <Link href={`/blogs/${blog.slug}`} className="text-primary hover:underline font-medium">
                  Read More
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
