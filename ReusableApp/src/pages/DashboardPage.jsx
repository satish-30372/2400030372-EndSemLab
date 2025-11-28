import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'
import { useState } from 'react'

export default function DashboardPage({ goTo }) {
  const [name, setName] = useState('Satish')

  return (
    <div className='space-y-6'>
      <div className='flex justify-between items-center'>
        <h2 className='text-2xl font-bold'>Dashboard</h2>

        <div className='flex gap-3'>
          <Button variant='ghost' color='gray' onClick={() => goTo('home')}>Back</Button>
          <Button color='indigo'>Save</Button>
        </div>
      </div>

      <div className='grid md:grid-cols-3 gap-6'>
        <Card title={`Welcome, ${name}`} subtitle='Profile card' variant='flat'>
          <p className='text-sm text-gray-600'>This is a flat variant card.</p>

          <div className='mt-4 flex gap-2'>
            <Button size='sm' variant='outline' color='indigo'>Edit</Button>
            <Button size='sm' variant='ghost' color='red'>Logout</Button>
          </div>
        </Card>

        <Card title='Customize' subtitle='Try inputs & buttons' variant='accent' accentColor='rose'>
          <div className='space-y-3'>
            <Input label='Name' value={name} onChange={e => setName(e.target.value)} />
            <div className='flex gap-2'>
              <Button color='rose'>Apply</Button>
              <Button variant='outline' color='rose'>Reset</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
