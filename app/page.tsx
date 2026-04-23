import Link from 'next/link'

function Home() {
  return (
    <div className='main_menu'>
      <ul>
        <li>
          <Link href='/dictionary'>
            Dictionary
          </Link>
        </li>
        <li>
          <Link href='/quiz'>
            Quiz
          </Link>
        </li>
      </ul>
    </div>
  )
}

export default Home