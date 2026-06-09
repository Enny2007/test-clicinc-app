import React, { Component } from 'react'
import HeaderNav from './HeaderNav'
import { Outlet } from 'react-router-dom'

export class LayoutIndex extends Component {
  render() {
    return (
      <>
        <HeaderNav/>
        <main className="pt-32">
          <Outlet/>
        </main>

      </>
    )
  }
}

export default LayoutIndex
