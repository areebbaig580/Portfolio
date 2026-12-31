import { Link } from 'react-router-dom'
import Available from '../common/Available'

import Technologies from './Technologies'

const RightText = () => {
  return (
    <div className='h-fit w-full xl:w-3/10 flex flex-col mt-10 md:mt-0'>
      <span className='uppercase md:tracking-wider md:text-transparent md:[-webkit-text-stroke:2px_black] text-5xl md:text-7xl xl:text-7xl font-semibold md:font-bold text-2'>Fullstack</span>
      <div className='text-4xl md:text-6xl lg:text-6xl xl:text-6xl lg:ml-20 uppercase font-semibold md:font-bold text-2'>Developer</div>
      <div className='w-full flex justify-start mt-5'>
        <div className="flex items-center gap-3 flex-wrap">
          <Link
            to="https://github.com/areebbaig580"
            target="_blank"
            className="rounded-full border border-gray-200 px-6 py-2.5 text-gray-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white hover:shadow-md"
          >
            GitHub
          </Link>

          <Link
            to="https://www.linkedin.com/"
            target="_blank"
            className="rounded-full border border-gray-200 px-6 py-2.5 text-gray-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white hover:shadow-md"
          >
            LinkedIn
          </Link>

          <Link
            to="mailto:your-email@example.com"
            className="rounded-full border border-gray-200 px-6 py-2.5 text-gray-800 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-black hover:bg-black hover:text-white hover:shadow-md"
          >
            Email
          </Link>
        </div>
      </div>
      {/* <Technologies/> */}
    </div>
  )
}

export default RightText
