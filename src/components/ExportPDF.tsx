import { Button } from 'antd'
import { DownloadOutlined } from '@ant-design/icons'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { useBundleStore } from '../store/useBundleStore'

export default function ExportPDF() {
  const { selectedParts } = useBundleStore()
  const hasSelections = Object.values(selectedParts).length > 0

  const handleExport = async () => {
    const element = document.getElementById('build-summary-export')
    if (!element) return

    const canvas = await html2canvas(element, { scale: 2 })
    const imgData = canvas.toDataURL('image/png')

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'px',
      format: [canvas.width / 2, canvas.height / 2],
    })

    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 2, canvas.height / 2)
    pdf.save('my-bundle.pdf')
  }

  return (
    <Button
      type="primary"
      icon={<DownloadOutlined />}
      onClick={handleExport}
      disabled={!hasSelections}
      style={{ width: '100%' }}
      aria-label="Export build summary as PDF"
    >
      Export as PDF
    </Button>
  )
}