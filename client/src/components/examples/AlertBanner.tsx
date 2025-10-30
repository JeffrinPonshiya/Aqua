import AlertBanner from '../AlertBanner'

export default function AlertBannerExample() {
  return (
    <div className="space-y-4 p-4">
      <AlertBanner
        type="critical"
        message="High water usage detected on Oct 28 - 2,450 liters (67% above average)"
        date="2 days ago"
      />
      <AlertBanner
        type="warning"
        message="Usage trending 20% higher than last month"
        date="Today"
      />
      <AlertBanner
        type="info"
        message="You've saved 1,200 liters this week by following conservation tips"
        dismissible={false}
      />
    </div>
  )
}
