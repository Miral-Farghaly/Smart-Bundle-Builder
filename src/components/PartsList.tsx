import { useBundleStore } from '../store/useBundleStore'
import { Card, Typography, Alert } from 'antd'
import PartCard from './PartCard.tsx'
import type { Part } from '../types'

const { Title } = Typography

const BUDGET = 1000

export default function PartsList() {
  const { parts, selectedParts } = useBundleStore()

  const totalSpent = Object.values(selectedParts).reduce(
    (sum, part) => sum + part.price, 0
  )

  const incompatibleIds = Object.values(selectedParts).flatMap(
    (part) => part.incompatibleWith
  )

  const grouped = parts.reduce((acc, part) => {
    if (!acc[part.category]) acc[part.category] = []
    acc[part.category].push(part)
    return acc
  }, {} as Record<string, Part[]>)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {Object.entries(grouped).map(([category, items]) => (
        <Card key={category}>
          <Title level={5} style={{ marginBottom: 12 }}>
            {category}
          </Title>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {items.map((part) => {
              const isSelected = selectedParts[part.category]?.id === part.id
              const isIncompatible = incompatibleIds.includes(part.id)
              const wouldExceedBudget =
                !isSelected &&
                totalSpent + part.price > BUDGET

              return (
                <PartCard
                  key={part.id}
                  part={part}
                  isSelected={isSelected}
                  isIncompatible={isIncompatible}
                  wouldExceedBudget={wouldExceedBudget}
                />
              )
            })}
          </div>
        </Card>
      ))}

      {totalSpent > BUDGET && (
        <Alert
          type="warning"
          showIcon
          message="You have exceeded the $1000 budget!"
        />
      )}

    </div>
  )
}