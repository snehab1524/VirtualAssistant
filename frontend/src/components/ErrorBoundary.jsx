import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    // Log the error to console or a reporting service
    console.error('ErrorBoundary caught an error', error, info)
  }

  reset = () => this.setState({ hasError: false, error: null })

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, textAlign: 'center' }}>
          <h2>Something went wrong.</h2>
          <p style={{ color: '#b00020' }}>{this.state.error?.message}</p>
          <button onClick={this.reset} style={{ padding: '8px 16px', cursor: 'pointer' }}>Try again</button>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
