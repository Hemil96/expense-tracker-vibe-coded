'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { SignInForm } from '@/components/auth/SignInForm'
import { SignUpForm } from '@/components/auth/SignUpForm'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
  const [showSignIn, setShowSignIn] = useState(false)
  const [showSignUp, setShowSignUp] = useState(false)
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (user && !loading) {
      router.push('/dashboard')
    }
  }, [user, loading, router])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  if (user) {
    return null // Will redirect to dashboard
  }

  if (showSignIn) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <SignInForm />
          <div className="text-center mt-4">
            <Button variant="link" onClick={() => setShowSignIn(false)}>
              Back to home
            </Button>
          </div>
        </div>
      </main>
    )
  }

  if (showSignUp) {
    return (
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          <SignUpForm />
          <div className="text-center mt-4">
            <Button variant="link" onClick={() => setShowSignUp(false)}>
              Back to home
            </Button>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Expense Tracker
          </h1>
          <p className="text-xl text-muted-foreground mb-8">
            Take control of your personal finances with our modern expense tracking solution
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-card p-6 rounded-lg border">
            <h2 className="text-2xl font-semibold mb-4">Quick Start</h2>
            <p className="text-muted-foreground mb-4">
              Get started by creating an account or signing in to begin tracking your expenses.
            </p>
            <div className="space-x-4">
              <Button onClick={() => setShowSignUp(true)}>Sign Up</Button>
              <Button variant="outline" onClick={() => setShowSignIn(true)}>Sign In</Button>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg border">
            <h2 className="text-2xl font-semibold mb-4">Features</h2>
            <ul className="text-muted-foreground space-y-2">
              <li>• Real-time expense tracking</li>
              <li>• Category management</li>
              <li>• Visual analytics</li>
              <li>• Secure data storage</li>
            </ul>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            Built with Next.js, React, and Supabase
          </p>
        </div>
      </div>
    </main>
  )
}
