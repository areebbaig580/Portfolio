import Brand from './Brand';

const Nav = () => {

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className='flex flex-col md:flex-row px-4 py-2 h-fit w-full md:items-center justify-between border-b border-gray-300 bg-white z-100 '>
      <Brand />
      <div className='flex w-full items-center justify-evenly md:justify-end gap-2 md:gap-4 nav-bar'>
        <div className='hover:cursor-pointer transform translate ease duration-300 hover:font-semibold select-none' onClick={() => scrollTo('home')}>Home</div>
        <div className='hover:cursor-pointer transform translate ease duration-300 hover:font-semibold select-none' onClick={() => scrollTo('projects')}>Projects</div>
        <div className='hover:cursor-pointer transform translate ease duration-300 hover:font-semibold select-none' onClick={() => scrollTo('about')}>About me</div>
        <div className='hover:cursor-pointer transform translate ease duration-300 hover:font-semibold select-none' onClick={() => scrollTo('contact')}>Contact me</div>
      </div>
    </div>
  )
}

export default Nav
