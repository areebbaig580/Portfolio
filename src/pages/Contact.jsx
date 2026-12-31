
import Form from '../components/forms/Form'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons'

const Contact = () => {
  return (
    <div className='flex flex-col scroll-mt-5 px-2' id='contact'>
      <div className='flex flex-col items-center h-[10vh] md:h-[22vh]'>
        <div className='absolute h-[20vh]'>
          <div className='relative top-6 text-6xl md:text-9xl font-bold text-neutral-100 select-none '>CONTACT</div>
          <div className='relative z-10 left-14 bottom-5 md:left-34 md:bottom-15 text-2xl md:text-5xl font-semibold w-fit'>Let's connect</div>
        </div>
      </div>
      <div >
        <div className='h-fit w-full flex flex-col md:flex-row px-2 md:px-4 lg:px-10 justify-between mb-5 mt-8' >
          <div>
            <div className='uppercase text-lg  lg:text-2xl xl:text-2xl font-semibold tracking-tighter'>Contact</div>
            <div className='uppercase text-5xl  lg:text-6xl xl:text-8xl font-semibold tracking-tighter'>Lets,</div>
            <div className='uppercase text-5xl lg:text-6xl xl:text-8xl font-semibold tracking-tighter'>Collaborate</div>
            <div className='uppercase text-5xl lg:text-6xl xl:text-8xl font-semibold tracking-tighter'>Together!</div>
            <div className='flex flex-col mt-2 pl-2 gap-2'>

              <a href='mailto:areebbig580@gmail.com' className='flex items-center gap-2 text-[#363636]'><FontAwesomeIcon icon={faEnvelope} /> areebbaig580@gmail.com</a>
              <a href="callto:+91 6396892198" className='flex items-center gap-2 text-[#363636]'><FontAwesomeIcon icon={faPhone} /> +91 6396892198</a>
            </div>
          </div>

          <Form />
        </div>

      </div>
    </div>
  )
}

export default Contact
