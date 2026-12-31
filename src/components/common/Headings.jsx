

const Headings = ({back , main}) => {
    return (
        <div className='flex flex-col items-center h-[15vh] md:h-[22vh]'>
            <div className='absolute h-[20vh]'>
                <div className='relative top-6 text-7xl md:text-9xl font-bold text-neutral-100 select-none '>{back}</div>
                <div className='relative z-10 left-3 bottom-6 md:left-15 md:bottom-14 text-2xl md:text-4xl font-semibold'>{main}</div>
            </div>
        </div>
    )
}

export default Headings
