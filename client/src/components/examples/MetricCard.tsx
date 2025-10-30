import MetricCard from '../MetricCard'
import { Droplets } from 'lucide-react'

export default function MetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      <MetricCard
        title="Today's Usage"
        value="1,247"
        unit="liters"
        icon={Droplets}
        trend={{ value: "15%", isPositive: true }}
      />
      <MetricCard
        title="Weekly Average"
        value="8,653"
        unit="liters"
        icon={Droplets}
        trend={{ value: "8%", isPositive: true }}
      />
      <MetricCard
        title="Monthly Total"
        value="35,240"
        unit="liters"
        icon={Droplets}
        trend={{ value: "3%", isPositive: false }}
      />
    </div>
  )
}
