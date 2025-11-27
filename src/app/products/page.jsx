import Link from 'next/link'
import React from 'react'

export default async function ProductsPage() {
    const res = await fetch('https://jsonplaceholder.typicode.com/users')
    const data = await res.json();
    console.log({ data })
    return <div className='flex flex-col'>
        <h2>This is Products Page</h2>

        {
            data.map(user => <Link key={user.id} href={`/products/${user.id}`}>{user.name}</Link>)
        }
    </div>
}
