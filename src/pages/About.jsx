import { Plus } from 'lucide-react';
import { useState } from 'react'
import Headings from '../components/common/Headings';
import StackIcon from 'tech-stack-icons'

const About = () => {
  const [active, setActive] = useState('frontend');
  return (
    <div className='h-fit w-full md:px-4 lg:px-10 scroll-mt-18 md:scroll-mt-2 pb-15 px-2' id='about'>

      <Headings back={'SKILLS'} main={'What I work with?'} />
      <div className='h-fit w-full flex flex-col items-center mt-5 gap-5'>
        <div className='h-fit w-[90vw] md:w-[60vw] shadow-lg px-4 py-4 rounded-3xl border border-[#cdcdcd] cursor-pointer'
          onClick={() => setActive(prev =>
            prev === 'frontend' ? null : 'frontend')}>

          <div className='flex justify-between'>
            <div className='texty-xl md:text-2xl font-semibold'>FRONTEND</div>
            <div> <Plus
              className={`transition-transform duration-300 ease-in-out ${active === 'frontend' ? 'rotate-45' : 'rotate-0'
                }`}
            /></div>
          </div>
          <div className={active === 'frontend' ? 'hidden' : 'flex text-[#595959]'}>Tap to know my Frontend tech stack</div>
          <div className={`flex gap-5 ${active === 'frontend' ? 'active-card py-2' : 'inactive-card'}`}>
            <StackIcon name="html5" className='h-10 w-10' />
            <StackIcon name="css3" className='h-10 w-10' />
            <StackIcon name="js" className='h-10 w-10' />
            <StackIcon name="react" className='h-10 w-10' />
            <StackIcon name="tailwindcss" className='h-10 w-10' />
            <StackIcon name="reactrouter" className='h-10 w-10' />
          </div>
        </div>

        <div className='h-fit w-[90vw] md:w-[60vw] shadow-lg px-4 py-4 rounded-3xl border border-[#cdcdcd] cursor-pointer'
          onClick={() => setActive(prev =>
            prev === 'backend' ? null : 'backend')}>

          <div className='flex justify-between'>
            <div className='text-xl md:text-2xl font-semibold'>BACKEND</div>
            <div> <Plus
              className={`transition-transform duration-300 ease-in-out ${active === 'backend' ? 'rotate-45' : 'rotate-0'
                }`}
            /></div>
          </div>
          <div className={active === 'backend' ? 'hidden' : 'flex text-[#595959]'}>Tap to know my Backend tech stack</div>
          <div className={`flex gap-5 ${active === 'backend' ? 'active-card py-2' : 'inactive-card'}`}>
            <StackIcon name="nodejs" className='h-10 w-10' />
            <StackIcon name="expressjs" className='h-10 w-10' />
            <StackIcon name="mongoose" className='h-10 w-10' />
            <StackIcon name="mongodb" className='h-10 w-10' />
          </div>
        </div>

        <div className='h-fit w-[90vw] md:w-[60vw] shadow-lg px-4 py-4 rounded-3xl border border-[#cdcdcd] cursor-pointer'
          onClick={() => setActive(prev =>
            prev === 'tools' ? null : 'tools')}>

          <div className='flex justify-between'>
            <div className='text-xl md:text-2xl font-semibold'>TOOLS</div>
            <div> <Plus
              className={`transition-transform duration-300 ease-in-out ${active === 'tools' ? 'rotate-45' : 'rotate-0'
                }`}
            /></div>
          </div>
          <div className={active === 'tools' ? 'hidden' : 'flex text-[#595959]'}>Tap to know my Tools stack</div>
          <div className={`flex gap-5 ${active === 'tools' ? 'active-card py-2' : 'inactive-card'}`}>
            <StackIcon name="git" className='h-10 w-10' />
            <StackIcon name="github" className='h-10 w-10' />
            <StackIcon name="vscode" className='h-10 w-10' />
            <StackIcon name="vitejs" className='h-10 w-10' />
            <StackIcon name="axios" className='h-10 w-10' />
            <StackIcon name="chartjs" className='h-10 w-10' />
          </div>
        </div>


      </div>
    </div >
  )
}

export default About
