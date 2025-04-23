import Link from 'next/link'
function Homepage() {
  return (

    <div className='flex justify-between'>Homepage
      
      <h1>Products</h1>

      <Link href="/login" >
        Create
      </Link>
    </div>
  )
}

export default Homepage