import { Link } from 'react-router-dom'

const MovieCard = ({ name, img, labels, tech, link }) => {
    return (
        <Link className='h-fit w-fit cursor-pointer group relative rounded-2xl overflow-hidden bg-white py-2 shadow-[0_4px_12px_-2px_rgba(0,0,0,0.08)] transform transition ease duration-300 hover:translate-y-[-5px]  hover:shadow-[0_4px_12px_-2px_rgba(0,0,0,0.14)] ' to={link} target="_blank"  rel="noopener noreferrer">

            <img src={img} alt="" className='h-[30vh] md:h-[17vh] lg:h-[20vh] xl:h-[32vh] 2xl:h-[320px] rounded-2xl px-4 py-4' />

            <div className='h-fit w-full rounded-b-lg flex flex-col gap-2 bg-white px-4'>
                <div className='text-xl font-semibold'>{name}</div>
                <div className='flex gap-2'>
                    {tech.map((t, index) => (

                        <div className='h-fit w-fit bg-white text-[#525252]' key={index}>{t}</div>
                    ))}

                </div>
            </div>
        </Link>
    )
}

export default MovieCard
