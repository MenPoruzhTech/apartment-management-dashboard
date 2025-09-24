"use client"

import { useState, useEffect } from "react"
import Cookies from "js-cookie"

interface User {
  id: string
  email: string
  name: string
  role: "admin" | "resident" | "security"
  apartmentId?: string
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = Cookies.get("auth-token")
    if (token) {
      // In a real app, verify token with backend
      // For demo, we'll simulate a logged-in admin user
      setUser({
        id: "1",
        email: "admin@apartmenthub.com",
        name: "Admin User",
        role: "admin",
      })
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const mockUser: User = {
      id: "1",
      email,
      name: "Admin User",
      role: "admin",
    }

    Cookies.set("auth-token", "mock-jwt-token", { expires: 7 })
    setUser(mockUser)
    return mockUser
  }

  const logout = () => {
    Cookies.remove("auth-token")
    setUser(null)
  }

  return {
    user,
    loading,
    login,
    logout,
    isAuthenticated: !!user,
  }
}
