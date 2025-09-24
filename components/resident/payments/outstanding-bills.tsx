"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, Calendar, IndianRupee, Smartphone, Building } from "lucide-react"

const outstandingBills = [
  {
    id: 1,
    type: "Maintenance",
    amount: 3500,
    dueDate: "2024-01-15",
    status: "due",
    description: "Monthly maintenance charges",
    breakdown: [
      { item: "Common Area Maintenance", amount: 2000 },
      { item: "Security Services", amount: 800 },
      { item: "Housekeeping", amount: 700 },
    ],
  },
  {
    id: 2,
    type: "Parking",
    amount: 1000,
    dueDate: "2024-01-15",
    status: "due",
    description: "Monthly parking charges",
    breakdown: [
      { item: "Car Parking Slot A-101", amount: 800 },
      { item: "Visitor Parking", amount: 200 },
    ],
  },
  {
    id: 3,
    type: "Amenities",
    amount: 500,
    dueDate: "2024-01-20",
    status: "upcoming",
    description: "Gym and clubhouse charges",
    breakdown: [
      { item: "Gym Membership", amount: 300 },
      { item: "Clubhouse Access", amount: 200 },
    ],
  },
]

export function OutstandingBills() {
  const [selectedBills, setSelectedBills] = useState<number[]>([])
  const [showPaymentDialog, setShowPaymentDialog] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState("")

  const toggleBillSelection = (billId: number) => {
    setSelectedBills((prev) => (prev.includes(billId) ? prev.filter((id) => id !== billId) : [...prev, billId]))
  }

  const selectAllBills = () => {
    setSelectedBills(outstandingBills.map((bill) => bill.id))
  }

  const clearSelection = () => {
    setSelectedBills([])
  }

  const getTotalAmount = () => {
    return outstandingBills
      .filter((bill) => selectedBills.includes(bill.id))
      .reduce((total, bill) => total + bill.amount, 0)
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "due":
        return <Badge variant="destructive">Due</Badge>
      case "upcoming":
        return <Badge variant="secondary">Upcoming</Badge>
      case "overdue":
        return <Badge className="bg-red-600 text-white">Overdue</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <Card className="gradient-card border-border/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IndianRupee className="h-5 w-5" />
          Outstanding Bills
        </CardTitle>
        <CardDescription>Pay your pending bills and charges</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Selection Controls */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={selectAllBills}>
              Select All
            </Button>
            <Button variant="outline" size="sm" onClick={clearSelection}>
              Clear
            </Button>
          </div>
          {selectedBills.length > 0 && (
            <Badge variant="outline">
              {selectedBills.length} selected • ₹{getTotalAmount().toLocaleString()}
            </Badge>
          )}
        </div>

        {/* Bills List */}
        <div className="space-y-3">
          {outstandingBills.map((bill) => (
            <div key={bill.id} className="p-4 rounded-lg bg-muted/50 border border-border">
              <div className="flex items-start gap-3">
                <Checkbox
                  checked={selectedBills.includes(bill.id)}
                  onCheckedChange={() => toggleBillSelection(bill.id)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h4 className="font-medium">{bill.type}</h4>
                      <p className="text-sm text-muted-foreground">{bill.description}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold">₹{bill.amount.toLocaleString()}</p>
                      {getStatusBadge(bill.status)}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      Due: {new Date(bill.dueDate).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Bill Breakdown */}
                  <div className="mt-3 space-y-1">
                    {bill.breakdown.map((item, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{item.item}</span>
                        <span>₹{item.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Payment Button */}
        {selectedBills.length > 0 && (
          <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
            <DialogTrigger asChild>
              <Button className="w-full gap-2">
                <CreditCard className="h-4 w-4" />
                Pay ₹{getTotalAmount().toLocaleString()} ({selectedBills.length} bills)
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Complete Payment</DialogTitle>
                <DialogDescription>
                  Pay ₹{getTotalAmount().toLocaleString()} for {selectedBills.length} selected bills
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Payment Method</label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="upi">
                        <div className="flex items-center gap-2">
                          <Smartphone className="h-4 w-4" />
                          UPI - Google Pay (user@okaxis)
                        </div>
                      </SelectItem>
                      <SelectItem value="card">
                        <div className="flex items-center gap-2">
                          <CreditCard className="h-4 w-4" />
                          HDFC Credit Card (**** 1234)
                        </div>
                      </SelectItem>
                      <SelectItem value="netbanking">
                        <div className="flex items-center gap-2">
                          <Building className="h-4 w-4" />
                          SBI Net Banking
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Payment Summary */}
                <div className="p-4 rounded-lg bg-muted/50 border border-border">
                  <h4 className="font-medium mb-2">Payment Summary</h4>
                  {outstandingBills
                    .filter((bill) => selectedBills.includes(bill.id))
                    .map((bill) => (
                      <div key={bill.id} className="flex justify-between text-sm mb-1">
                        <span>{bill.type}</span>
                        <span>₹{bill.amount.toLocaleString()}</span>
                      </div>
                    ))}
                  <div className="border-t border-border pt-2 mt-2">
                    <div className="flex justify-between font-medium">
                      <span>Total Amount</span>
                      <span>₹{getTotalAmount().toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button onClick={() => setShowPaymentDialog(false)} className="flex-1" disabled={!paymentMethod}>
                    Proceed to Pay
                  </Button>
                  <Button variant="outline" onClick={() => setShowPaymentDialog(false)} className="flex-1">
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </CardContent>
    </Card>
  )
}
