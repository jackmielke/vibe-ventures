import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { supabase } from "@/integrations/supabase/client"

export const AdminRoleManager = () => {
  const [email, setEmail] = useState("")
  const [role, setRole] = useState<string>("")
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleAssignRole = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email || !role) {
      toast({
        title: "Error",
        description: "Please provide both email and role",
        variant: "destructive"
      })
      return
    }

    setIsLoading(true)

    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        toast({
          title: "Error",
          description: "You must be logged in to assign roles",
          variant: "destructive"
        })
        return
      }

      const response = await fetch('https://efdqqnubowgwsnwvlalp.supabase.co/functions/v1/assign-admin-role', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${session.access_token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, role })
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to assign role')
      }

      toast({
        title: "Success",
        description: result.message
      })

      setEmail("")
      setRole("")
    } catch (error) {
      console.error('Error assigning role:', error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to assign role",
        variant: "destructive"
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Role Management</CardTitle>
        <CardDescription>
          Assign admin or member roles to users
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleAssignRole} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">User Email</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="user@example.com"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Select value={role} onValueChange={setRole}>
              <SelectTrigger>
                <SelectValue placeholder="Select a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="member">Member</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button 
            type="submit" 
            className="w-full" 
            disabled={isLoading}
          >
            {isLoading ? "Assigning..." : "Assign Role"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}