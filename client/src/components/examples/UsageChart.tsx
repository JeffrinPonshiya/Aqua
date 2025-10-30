import UsageChart from '../UsageChart'

const dailyData = [
  { name: 'Mon', usage: 1200 },
  { name: 'Tue', usage: 1350 },
  { name: 'Wed', usage: 980 },
  { name: 'Thu', usage: 1100 },
  { name: 'Fri', usage: 1450 },
  { name: 'Sat', usage: 1600 },
  { name: 'Sun', usage: 1247 },
]

const weeklyData = [
  { name: 'Week 1', usage: 8500 },
  { name: 'Week 2', usage: 7800 },
  { name: 'Week 3', usage: 9200 },
  { name: 'Week 4', usage: 8653 },
]

export default function UsageChartExample() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4">
      <UsageChart title="Daily Usage (Last 7 Days)" data={dailyData} type="line" />
      <UsageChart title="Weekly Comparison" data={weeklyData} type="bar" />
    </div>
  )
}
