import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { setUsername } from "@/lib/actions"

export default async function OnboardingPage() {
  // Get current user session
  const session = await auth()
  
  // Redirect to sign-in if not logged in
  if (!session?.user?.id) {
    redirect("/signin")
  }

  // Check if user already has a username
  const user = await db.user.findUnique({
    where: { id: session.user.id },
    select: { username: true },
  })

  // If user already has username, redirect to dashboard
  if (user?.username) {
    redirect("/dashboard")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Welcome to LinkFolio!
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Let's set up your profile
          </p>
        </div>
        
        <div className="mt-8 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Choose Your Username
            </h3>
            
            <p className="text-sm text-gray-600 mb-4">
              Your profile will be available at:
            </p>
            
            <div className="bg-gray-100 p-3 rounded-md mb-6">
              <code className="text-sm font-mono text-gray-800">
                linkfolio.com/
                <span className="text-blue-600 font-semibold">username</span>
              </code>
            </div>

            <form action={setUsername} className="space-y-4">
              <div>
                <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  name="username"
                  required
                  minLength={3}
                  maxLength={20}
                  pattern="[a-zA-Z0-9_]+"
                  placeholder="your-username"
                  className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Only letters, numbers, and underscores. 3-20 characters.
                </p>
              </div>
              
              <button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Continue to Dashboard
              </button>
            </form>
          </div>
          
          <div className="text-center">
            <p className="text-xs text-gray-500">
              You can change your username later in settings
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}