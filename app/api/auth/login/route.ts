import { type NextRequest, NextResponse } from "next/server"
import { generateToken } from "@/lib/auth"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Mock authentication - in real app, verify against database
    const mockUsers = [
      {
        id: "1",
        email: "admin@apartmenthub.com",
        password: "admin123",
        name: "Admin User",
        role: "admin" as const,
      },
      {
        id: "2",
        email: "resident@example.com",
        password: "resident123",
        name: "John Resident",
        role: "resident" as const,
        apartmentId: "apt-101",
      },
    ]

    const user = mockUsers.find((u) => (u.email === email || u.email === email) && u.password === password)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    const { password: _, ...userWithoutPassword } = user
    const token = generateToken(userWithoutPassword)

    const response = NextResponse.json({
      user: userWithoutPassword,
      token,
    })

    // Set HTTP-only cookie
    response.cookies.set("auth-token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    })

    return response
  } catch (error) {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
