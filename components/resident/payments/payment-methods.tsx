"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, Smartphone, Building, Plus, Trash2, Star } from "lucide-react"

const paymentMethods = [
  {
    id: 1,
    type: "UPI",
    name: "Google Pay",
    identifier: "user@okaxis",
    isDefault: true,
    icon: Smartphone,
    color: "text-green-500",
  },
  {
    id: 2,
    type: "Card",
    name: "HDFC Credit Card",
    identifier: "**** **** **** 1234",
    isDefault: false,
    icon: CreditCard,
    color: "text-blue-500",
  },
  {
    id: 3,
    type: "Net Banking",
    name: "State Bank of India",
    identifier: "SBI Net Banking",
    isDefault: false,
    icon: Building,
    color: "text-purple-500",
  },
]

export function PaymentMethods() {
  const [methods, setMethods] = useState(paymentMethods)
  const [autoPayEnabled, setAutoPayEnabled] = useState(true)
  const [showAddDialog, setShowAddDialog] = useState(false)

  const setAsDefault = (id: number) => {
    setMethods(
      methods.map((method) => ({
        ...method,
        isDefault: method.id === id,
      })),
    )
  }

  const removeMethod = (id: number) => {
    setMethods(methods.filter((method) => method.id !== id))
  }

  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Payment Methods
        </CardTitle>
        <CardDescription>Manage your payment options and auto-pay settings</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Auto Pay Setting */}
        <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50 border border-border">
          <div>
            <h4 className="font-medium">Auto Pay</h4>
            <p className="text-sm text-muted-foreground">Automatically pay bills on due date</p>
          </div>
          <Switch checked={autoPayEnabled} onCheckedChange={setAutoPayEnabled} />
        </div>

        {/* Payment Methods List */}
        <div className="space-y-3">
          {methods.map((method) => (
            <div
              key={method.id}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg bg-muted`}>
                  <method.icon className={`h-4 w-4 ${method.color}`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium">{method.name}</p>
                    {method.isDefault && (
                      <Badge variant="default" className="gap-1">
                        <Star className="h-3 w-3" />
                        Default
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{method.identifier}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {!method.isDefault && (
                  <Button variant="outline" size="sm" onClick={() => setAsDefault(method.id)}>
                    Set Default
                  </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => removeMethod(method.id)}>
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Payment Method */}
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full gap-2 bg-transparent">
              <Plus className="h-4 w-4" />
              Add Payment Method
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Payment Method</DialogTitle>
              <DialogDescription>Add a new payment method for your bills</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="payment-type">Payment Type</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select payment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="upi">UPI</SelectItem>
                    <SelectItem value="card">Credit/Debit Card</SelectItem>
                    <SelectItem value="netbanking">Net Banking</SelectItem>
                    <SelectItem value="wallet">Digital Wallet</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="method-name">Method Name</Label>
                <Input id="method-name" placeholder="e.g., My HDFC Card" />
              </div>
              <div>
                <Label htmlFor="identifier">UPI ID / Card Number</Label>
                <Input id="identifier" placeholder="e.g., user@paytm or card number" />
              </div>
              <div className="flex gap-2">
                <Button onClick={() => setShowAddDialog(false)} className="flex-1">
                  Add Method
                </Button>
                <Button variant="outline" onClick={() => setShowAddDialog(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
