import { Component, type ErrorInfo, type ReactNode } from 'react'
import { reportRenderStatus } from '@/components/kit/renderStatus'

interface SectionBoundaryProps {
  children: ReactNode
}

interface SectionBoundaryState {
  hasError: boolean
}

export default class SectionBoundary extends Component<
  SectionBoundaryProps,
  SectionBoundaryState
> {
  state: SectionBoundaryState = { hasError: false }

  static getDerivedStateFromError(): SectionBoundaryState {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    reportRenderStatus({
      ok: false,
      reason: 'section_error_boundary',
      error: String(error?.message || error || 'unknown'),
      stack: String(error?.stack || '').slice(0, 4000),
      componentStack: String(info?.componentStack || '').slice(0, 4000),
    })
    if (import.meta.env.DEV) {
      console.error('Section failed to render:', error, info)
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="px-6 py-8 text-center text-sm text-foreground/60"
        >
          This section could not be displayed.
        </div>
      )
    }
    return this.props.children
  }
}
