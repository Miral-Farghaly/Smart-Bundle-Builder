import { useEffect } from 'react'
import { ConfigProvider, theme, Switch, Layout, Typography } from 'antd'
import { BulbOutlined, BulbFilled } from '@ant-design/icons'
import { useBundleStore } from './store/useBundleStore'
import PartsList from './components/PartsList.tsx'
import BuildSummary from './components/BuildSummary.tsx'

const { Header, Content } = Layout
const { Title } = Typography

export default function App() {
  const { isDarkMode, toggleTheme, fetchParts, fetchBuild } = useBundleStore()

  // fetch parts and saved build when app loads
  useEffect(() => {
    fetchParts()
    fetchBuild()
  }, [])

  return (
    <ConfigProvider
      theme={{
        algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: '#850567',
          borderRadius: 8,
        },
      }}
    >
      <Layout style={{ minHeight: '100vh' }}>

        {/* ── header ── */}
        <Header style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 24px',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}>
          <Title level={2} style={{ color: 'yellow', margin: 0 }}>
            🖥️ Smart Bundle Builder
          </Title>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <BulbOutlined style={{ color: 'white' }} />
            <Switch
              checked={isDarkMode}
              onChange={toggleTheme}
              aria-label="Toggle dark mode"
            />
            <BulbFilled style={{ color: 'yellow' }} />
          </div>
        </Header>

        {/* ── main content ── */}
        <Content style={{ padding: '24px', maxWidth: 1200, margin: '0 auto', width: '100%' }}>
          <div
          className="bundle-grid"
           style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) 320px',
            gap: 24,
            alignItems: 'start',
          }}>
            <PartsList />
            <BuildSummary />
          </div>
        </Content>

      </Layout>
    </ConfigProvider>
  )
}