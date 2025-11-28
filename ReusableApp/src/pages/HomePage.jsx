import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import { useState } from 'react'

export default function HomePage({ goTo }) {
  const [search, setSearch] = useState('')

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <h2 className='text-2xl font-bold'>Home</h2>

        <div className='flex gap-3'>
          <Button variant='outline' color='violet' onClick={() => goTo('dashboard')}>
            Go to Dashboard
          </Button>
          <Button color='green'>Primary</Button>
        </div>
      </div>

      <div className='grid md:grid-cols-2 gap-6'>
        <Card title='Search' subtitle='Look up something quickly' variant='accent' accentColor='cyan'>
          <div className='flex gap-3 items-center'>
            <Input
              label='Find'
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder='Search the portal...'
            />
            <Button color='cyan'>Search</Button>
          </div>
        </Card>

        <Card title='Quick Links' subtitle='Different button styles'>
          <div className='flex flex-wrap gap-3'>
            <Button color='rose'>Danger</Button>
            <Button variant='outline' color='orange'>Outline</Button>
            <Button variant='ghost' color='teal'>Ghost</Button>
            <Button size='sm' color='purple'>Small</Button>
            <Button size='lg' color='blue'>Large</Button>
          </div>
        </Card>
      </div>
    </div>
  )
}
