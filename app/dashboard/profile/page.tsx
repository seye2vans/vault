"use client"

import type React from "react"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DashboardNav } from "@/components/dashboard-nav"

interface User {
  email: string
  username: string
  balance: number
  portfolio: Record<string, number>
  transactions: any[]
}

export default function ProfilePage() {
  const router = useRouter()
  const [user, setUser] = useState<User | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    newPassword: "",
    confirmPassword: "",
  })

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    const parsedUser = JSON.parse(userData)
    setUser(parsedUser)
    setFormData({
      username: parsedUser.username,
      email: parsedUser.email,
      newPassword: "",
      confirmPassword: "",
    })
  }, [router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSaveChanges = () => {
    if (formData.newPassword && formData.newPassword !== formData.confirmPassword) {
      alert("Passwords do not match")
      return
    }

    if (user) {
      const updatedUser = {
        ...user,
        username: formData.username,
        email: formData.email,
        ...(formData.newPassword && { password: formData.newPassword }),
      }
      localStorage.setItem("user", JSON.stringify(updatedUser))
      setUser(updatedUser)
      setFormData((prev) => ({
        ...prev,
        newPassword: "",
        confirmPassword: "",
      }))
      setIsEditing(false)
      alert("Profile updated successfully!")
    }
  }

  if (!user) return null

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f0a1f] via-[#2a1a4f] to-[#0f0a1f]">
      <DashboardNav user={user} />

      <div className="pt-20 md:pt-32 px-4 pb-20">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">Profile Settings</h1>
            <p className="text-muted-foreground text-sm md:text-base">
              Manage your account information and preferences
            </p>
          </div>

          <div className="space-y-6">
            {/* Profile Card */}
            <div className="p-6 md:p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card to-card/50">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-2xl font-bold text-primary-foreground flex-shrink-0">
                  {user.username[0].toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-xl md:text-2xl font-bold">{user.username}</p>
                  <p className="text-muted-foreground text-sm break-all">{user.email}</p>
                </div>
              </div>

              {!isEditing && (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-6 py-2 bg-primary/20 border border-primary text-primary rounded-lg hover:bg-primary/30 transition-all font-semibold text-sm md:text-base"
                >
                  Edit Profile
                </button>
              )}
            </div>

            {/* Edit Form */}
            {isEditing && (
              <div className="p-6 md:p-8 rounded-xl border border-primary/30 bg-gradient-to-br from-card to-card/50">
                <h3 className="text-lg md:text-xl font-bold mb-6">Edit Profile</h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Username</label>
                    <input
                      type="text"
                      name="username"
                      value={formData.username}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm md:text-base"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm md:text-base"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">New Password (Optional)</label>
                    <input
                      type="password"
                      name="newPassword"
                      value={formData.newPassword}
                      onChange={handleInputChange}
                      placeholder="Leave blank to keep current password"
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm md:text-base"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 rounded-lg border border-border bg-input text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-sm md:text-base"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-4">
                    <button
                      onClick={handleSaveChanges}
                      className="flex-1 py-2 bg-gradient-to-r from-primary to-cyan-400 text-primary-foreground font-semibold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all text-sm md:text-base"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => setIsEditing(false)}
                      className="flex-1 py-2 border border-border text-foreground font-semibold rounded-lg hover:bg-card transition-all text-sm md:text-base"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Account Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="p-6 rounded-xl border border-border bg-card/50">
                <p className="text-muted-foreground text-xs md:text-sm mb-2">Total Deposits</p>
                <p className="text-xl md:text-2xl font-bold text-primary">
                  $
                  {user.transactions
                    .filter((t) => t.type === "deposit")
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toFixed(2)}
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-card/50">
                <p className="text-muted-foreground text-xs md:text-sm mb-2">Total Transfers</p>
                <p className="text-xl md:text-2xl font-bold text-primary">
                  $
                  {user.transactions
                    .filter((t) => t.type === "transfer")
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toFixed(2)}
                </p>
              </div>

              <div className="p-6 rounded-xl border border-border bg-card/50">
                <p className="text-muted-foreground text-xs md:text-sm mb-2">Total Withdrawals</p>
                <p className="text-xl md:text-2xl font-bold text-primary">
                  $
                  {user.transactions
                    .filter((t) => t.type === "withdraw")
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
