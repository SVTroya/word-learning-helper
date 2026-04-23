'use client'

import Image from 'next/image'

function AddBtn() {
  return (
    <button onClick={() => console.log('Clicked Add')}
            className='absolute bottom-8 right-8 bg-button shadow-lg rounded-full p-2 text-xl hover:bg-button-hover focus:bg-button-hover'
    >
      <Image src='/icons/plus.svg' alt='Add a word' width={40} height={40}/>
    </button>
  )
}

export default AddBtn
