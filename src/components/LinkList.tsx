"use client"  // This component runs in the browser

import { useState } from "react"
import { deleteLink } from "@/lib/actions"
import LinkForm from "./LinkForm"

interface Link {
  id: string
  title: string
  url: string
  icon: string | null
  clicks: number
  order: number
  createdAt: Date
}

interface LinkListProps {
  links: Link[]
}

export default function LinkList({ links }: LinkListProps) {
  const [editingLink, setEditingLink] = useState<Link | null>(null)
  const [deletingLinkId, setDeletingLinkId] = useState<string | null>(null)

  const handleDelete = async (linkId: string) => {
    if (!confirm("Are you sure you want to delete this link?")) {
      return
    }

    setDeletingLinkId(linkId)
    
    try {
      const result = await deleteLink(linkId)
      if (!result.success) {
        alert(result.message)
      }
    } catch (error) {
      alert("Failed to delete link. Please try again.")
    } finally {
      setDeletingLinkId(null)
    }
  }

  const handleEdit = (link: Link) => {
    setEditingLink(link)
  }

  const handleFormSuccess = () => {
    setEditingLink(null)
  }

  if (links.length === 0) {
    return (
      <div className="text-center py-12">
        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
        </svg>
        <h3 className="mt-2 text-sm font-medium text-gray-900">No links yet</h3>
        <p className="mt-1 text-sm text-gray-500">
          Get started by adding your first link.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {links.map((link) => (
        <div
          key={link.id}
          className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3 flex-1">
              {/* Drag Handle */}
              <div className="text-gray-400 cursor-move">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                </svg>
              </div>

              {/* Link Icon */}
              <div className="text-2xl">
                {link.icon || "🔗"}
              </div>

              {/* Link Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-medium text-gray-900 truncate">
                  {link.title}
                </h3>
                <p className="text-sm text-gray-500 truncate">
                  {link.url}
                </p>
                <div className="flex items-center mt-1 space-x-4">
                  <span className="text-xs text-gray-400">
                    {link.clicks} clicks
                  </span>
                  <span className="text-xs text-gray-400">
                    Added {new Date(link.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => handleEdit(link)}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Edit
              </button>
              
              <button
                onClick={() => handleDelete(link.id)}
                disabled={deletingLinkId === link.id}
                className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
              >
                {deletingLinkId === link.id ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Edit Modal */}
      {editingLink && (
        <LinkForm
          link={editingLink}
          onSuccess={handleFormSuccess}
        />
      )}
    </div>
  )
}