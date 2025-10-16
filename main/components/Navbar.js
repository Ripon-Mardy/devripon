import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='container mx-auto'>
        {/* logo  */}
        <div className='flex items-center justify-center gap-5 text-lg'>
          <Link href={'/'}>Home</Link>
          <Link href={'/posts'}>Posts</Link>
        </div>
    </nav>
  )
}

export default Navbar