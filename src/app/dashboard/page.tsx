import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { addLink, deleteLink, updateLink } from "@/lib/actions"
import LinkForm from "@/components/LinkForm"
import LinkList from "@/components/LinkList"

export default async function DashboardPage() {
  // Get current user session
  const session = await auth()
  
  // Redirect to sign-in if not logged in
  if (!session?.user?.id) {
    redirect("/signin")
  }

  // Get user data
  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { 
      username: true, 
      name: true, 
      image: true,
      bio: true 
    },
  })

  // If user doesn't have username, redirect to onboarding
  if (!user?.username) {
    redirect("/onboarding")
  }

  // Get user's links
  const links = await db.link.findMany({
    where: { userId: session.user.id },
    orderBy: { order: "asc" },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              {user.image && (
                <img
                  src={user.image}
                  alt={user.name || ""}
                  className="h-10 w-10 rounded-full mr-3"
                />
              )}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Welcome back, {user.name || "User"}!
                </h1>
                <p className="text-sm text-gray-600">
                  Manage your links and profile
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <a
                href={`/${user.username}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                View Public Profile
              </a>
              
              <form action="/api/auth/signout" method="post">
                <button
                  type="submit"
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign Out
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Links Section */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-medium text-gray-900">
                    Your Links ({links.length})
                  </h2>
                  <LinkForm />
                </div>
              </div>
              
              <div className="p-6">
                {links.length === 0 ? (
                  <div className="text-center py-12">
                    <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No links yet</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Get started by adding your first link.
                    </p>
                  </div>
                ) : (
                  <LinkList links={links} />
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Profile Preview */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Profile Preview
              </h3>
              
              <div className="text-center">
                {user.image && (
                  <img
                    src={user.image}
                    alt={user.name || ""}
                    className="mx-auto h-16 w-16 rounded-full mb-3"
                  />
                )}
                <h4 className="text-lg font-semibold text-gray-900">
                  {user.name || "Your Name"}
                </h4>
                <p className="text-sm text-gray-600 mb-2">
                  @{user.username}
                </p>
                {user.bio && (
                  <p className="text-sm text-gray-500">
                    {user.bio}
                  </p>
                )}
                <div className="mt-4">
                  <a
                    href={`/${user.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-500 text-sm font-medium"
                  >
                    linkfolio.com/{user.username}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Quick Stats
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Links</span>
                  <span className="text-sm font-medium text-gray-900">
                    {links.length}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Total Clicks</span>
                  <span className="text-sm font-medium text-gray-900">
                    {links.reduce((sum, link) => sum + link.clicks, 0)}
                  </span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Most Clicked</span>
                  <span className="text-sm font-medium text-gray-900">
                    {links.length > 0 
                      ? links.reduce((max, link) => 
                          link.clicks > max.clicks ? link : max
                        ).title
                      : "None"
                    }
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}