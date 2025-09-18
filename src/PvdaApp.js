import React from 'react'
import PvdaUseState from './components/PvdaUseState'
import PvdaListStudent from './components/PvdaListStudent'
import PvdaUseEffectDemo from './components/PvdaUseEffectDemo'
import PvdaExampleContext from './components/PvdaExampleContext'

export default function PvdaApp() {
  return (
    <div className='container border'>
        <h1>React Hook - Demo [Trịnh Văn Chung]</h1>
        <hr/>

        {/* <PvdaUseState />

        <PvdaListStudent />

        <PvdaUseEffectDemo /> */}

        <PvdaExampleContext />
    </div>
  )
}
