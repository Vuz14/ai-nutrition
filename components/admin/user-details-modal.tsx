"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface UserDetailsModalProps {
  user: any
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function UserDetailsModal({ user, open, onOpenChange }: UserDetailsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{user.full_name}</DialogTitle>
          <DialogDescription>{user.email}</DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="health">Health Data</TabsTrigger>
            <TabsTrigger value="plans">Plans</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Email</CardTitle>
                </CardHeader>
                <CardContent>{user.email}</CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Gender</CardTitle>
                </CardHeader>
                <CardContent>{user.gender}</CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Age</CardTitle>
                </CardHeader>
                <CardContent>{user.age} years</CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Goal</CardTitle>
                </CardHeader>
                <CardContent>{user.goal}</CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="health" className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Height</CardTitle>
                </CardHeader>
                <CardContent>{user.height} cm</CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Weight</CardTitle>
                </CardHeader>
                <CardContent>{user.weight} kg</CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">BMI</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-2">
                  <span className="font-bold text-lg">{user.bmi}</span>
                  <Badge>{user.bmi_status}</Badge>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Activity Level</CardTitle>
                </CardHeader>
                <CardContent>{user.activity_level}</CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="plans">
            <Card>
              <CardHeader>
                <CardTitle>User Plans</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">No nutrition or workout plans created yet.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
