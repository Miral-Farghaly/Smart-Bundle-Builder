import { useBundleStore } from '../store/useBundleStore'
import { Card, Progress, Button, Typography, Divider, Empty } from 'antd'
import { UndoOutlined, RedoOutlined } from '@ant-design/icons'
import ExportPDF from './ExportPDF.tsx'

const { Text, Title } = Typography
const BUDGET = 1000

export default function BuildSummary() {
  const {
    selectedParts,
    past,
    future,
    undo,
    redo,
  } = useBundleStore()

  const selectedList = Object.values(selectedParts)
  const totalSpent = selectedList.reduce((sum, part) => sum + part.price, 0)
  const percentUsed = Math.round((totalSpent / BUDGET) * 100)
  const remaining = BUDGET - totalSpent

  // progress bar color based on budget used
  const getProgressColor = () => {
    if (percentUsed >= 100) return '#e21d1d'
    if (percentUsed >= 80) return '#ee9208'
    return '#1fd190'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

      {/* ── budget card ── */}
      <Card>
        <Title level={5} style={{ marginBottom: 12 }}>Budget</Title>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
          <Text strong style={{ fontSize: 22 }}>${totalSpent}</Text>
          <Text type="secondary">of $1,000</Text>
        </div>

        <Progress
          percent={percentUsed > 100 ? 100 : percentUsed}
          strokeColor={getProgressColor()}
          showInfo={false}
          aria-label={`Budget used: ${percentUsed}%`}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
          <Text type="secondary" style={{ fontSize: 12 }}>used</Text>
          <Text
            style={{
              fontSize: 12,
              color: remaining < 0 ? '#ec1515' : 'inherit'
            }}
          >
            {remaining < 0 ? '-' : ''}${Math.abs(remaining)} left
          </Text>
        </div>
      </Card>

      {/* ── build summary card ── */}
      <Card id="build-summary-export">
        <Title level={5} style={{ marginBottom: 12 }}>Your build</Title>

        {selectedList.length === 0 ? (
          <Empty
            description="No parts selected yet"
            image={Empty.PRESENTED_IMAGE_SIMPLE}
          />
        ) : (
          <>
            {selectedList.map((part) => (
              <div
                key={part.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '6px 0',
                  borderBottom: '0.5px solid var(--color-border-tertiary)',
                }}
              >
                <Text type="secondary">{part.name}</Text>
                <Text>${part.price}</Text>
              </div>
            ))}

            <Divider style={{ margin: '10px 0' }} />

            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Text strong>Total</Text>
              <Text
                strong
                style={{ color: totalSpent > BUDGET ? '#E24B4A' : '#378ADD' }}
              >
                ${totalSpent}
              </Text>
            </div>
          </>
        )}
      </Card>

      {/* ── undo / redo card ── */}
      <Card>
        <Title level={5} style={{ marginBottom: 12 }}>History</Title>
        <div style={{ display: 'flex', gap: 8 }}>
          <Button
            icon={<UndoOutlined />}
            onClick={undo}
            disabled={past.length === 0}
            style={{ flex: 1 }}
            aria-label="Undo last selection"
          >
            Undo
          </Button>
          <Button
            icon={<RedoOutlined />}
            onClick={redo}
            disabled={future.length === 0}
            style={{ flex: 1 }}
            aria-label="Redo last selection"
          >
            Redo
          </Button>
        </div>
      </Card>

      {/* ── export pdf ── */}
      <ExportPDF />

    </div>
  )
}