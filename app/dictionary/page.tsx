import React from 'react'
import Link from 'next/link'
import AddBtn from '@/components/AddBtn'

function Dictionary() {
  const words: string[] = ['Apple', 'Banana', 'Cucumber']
  return (
    <div className='dictionary'>
      <ul>
        {words.map((word) => (
          <li key={word}><Link className='w-full block' href={`/dictionary/${word}`}>{word}</Link></li>))}
      </ul>
      <AddBtn/>
    </div>
  )
}

export default Dictionary
