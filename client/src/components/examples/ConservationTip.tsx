import ConservationTip from '../ConservationTip'
import { Droplets, Wrench, Sprout } from 'lucide-react'

export default function ConservationTipExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      <ConservationTip
        title="Fix Leaky Faucets"
        description="A dripping faucet can waste up to 15 liters per day. Check all faucets and repair any leaks immediately."
        impact="high"
        category="Indoor"
        icon={Wrench}
      />
      <ConservationTip
        title="Install Low-Flow Showerheads"
        description="Reduce shower water usage by up to 50% while maintaining good pressure and comfort."
        impact="high"
        category="Indoor"
        icon={Droplets}
      />
      <ConservationTip
        title="Water Plants Early Morning"
        description="Water outdoor plants in the early morning to reduce evaporation and ensure better absorption."
        impact="medium"
        category="Outdoor"
        icon={Sprout}
      />
    </div>
  )
}
