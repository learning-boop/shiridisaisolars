import { Component } from 'react'

/** If a 3D scene fails (old GPU, lost context, asset error), show the static fallback instead. */
export default class SceneBoundary extends Component {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error) {
    console.warn('3D scene disabled:', error?.message)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
