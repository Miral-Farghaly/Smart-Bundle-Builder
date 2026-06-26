import { useBundleStore } from '../store/useBundleStore'
import { Tag, Typography } from 'antd'
import type { Part } from '../types'

const { Text } = Typography

interface Props {
  part: Part
  isSelected: boolean
  isIncompatible: boolean
  wouldExceedBudget: boolean
}

export default function PartCard({
  part,
  isSelected,
  isIncompatible,
  wouldExceedBudget,
}: Props) {
  const { selectPart } = useBundleStore()

  const isDisabled = isIncompatible || wouldExceedBudget

  const handleClick = () => {
    if (isDisabled && !isSelected) return
    selectPart(part)
  }

  // background color based on state
  const getBg = () => {
    if (isSelected) return '#aebff5'
    if (isDisabled) return 'var(--color-background-secondary)'
    return undefined
  }

  const getBorder = () => {
    if (isSelected) return '1.5px solid #db5dc8'
    if (isDisabled) return '0.5px solid var(--color-border-tertiary)'
    return '0.5px solid var(--color-border-tertiary)'
  }

  return (
    <div
      role="button"
      tabIndex={isDisabled && !isSelected ? -1 : 0}
      aria-pressed={isSelected}
      aria-disabled={isDisabled && !isSelected}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleClick()
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '10px 14px',
        borderRadius: 8,
        border: getBorder(),
        background: getBg(),
        opacity: isDisabled && !isSelected ? 0.45 : 1,
        cursor: isDisabled && !isSelected ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s',
      }}
    >
      {/* left side — radio + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{
          width: 16,
          height: 16,
          borderRadius: '50%',
          border: isSelected ? '5px solid #378ADD' : '1.5px solid #888',
          flexShrink: 0,
          transition: 'all 0.2s',
        }} />
        <Text style={{ opacity: isDisabled && !isSelected ? 0.6 : 1 }}>
          {part.name}
        </Text>
      </div>

      {/* right side — tags + price */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {isSelected && <Tag color="blue">selected</Tag>}
        {isIncompatible && <Tag color="red">incompatible</Tag>}
        {wouldExceedBudget && !isIncompatible && (
          <Tag color="orange">over budget</Tag>
        )}
        <Text strong>${part.price}</Text>
      </div>
    </div>
  )
}