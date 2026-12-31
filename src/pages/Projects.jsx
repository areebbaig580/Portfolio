import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import MovieCard from '../components/project/MovieCard';
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom';

const Projects = () => {
  const projects = [
    {
      name: "Musicly [In Production]",
      image: "/musicly.png",
      liveLink: "",
      tech: [
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
    },
    {
      name: "Movie App",
      image: "/movie-app.png",
      liveLink: "https://movies-hub-vert-xi.vercel.app/",
      tech: [
        "React",
        "Tailwind CSS",
      ],
    },
    {
      name: "Pomoductivity",
      image: "/pomoductivity-pro.png",
      liveLink: "https://pomoductivity-pro.vercel.app/",
      tech: [
        "React",
        "Tailwind CSS",
      ],
    },
    {
      name: "Habitly",
      image: "/Habit-tracker.png",
      liveLink: "https://habitly-areeb-baig.vercel.app/",
      tech: [
        "HTML",
        "CSS",
        "JavaScript",
      ],
    },
  ];
  return (
    <div className='min-h-[70vh] w-full flex  xl:px-4 2xl:px-8 flex-col items-center mb-4 scroll-mt-10 md:scroll-mt-0 relative bg-[#F7F7F7] px-2' id='projects'>
      <div className='flex flex-col items-center h-[14vh] md:h-[14vh] lg:h-[14vh] xl:h-[16vh]'>
        <div className='absolute'>
          <div className='relative top-6 text-7xl md:text-9xl font-bold text-neutral-200 select-none '>PROJECTS</div>
          <div className='relative z-10 left-19 bottom-6 md:left-32 md:bottom-15 text-2xl md:text-5xl font-semibold w-fit'>Things I've built</div>
        </div>
      </div>

      <div className='w-[90vw] md:w-[70vw] flex justify-end'>

        <Link className='my-4 rounded-xl h-fit w-fit px-2 py-1 text-sm md:text-lg flex gap-1 items-center bg-white text-black 
            cursor-pointer transition duration-300 ease-in hover:bg-black hover:text-white font-semibold select-none shadow-[0_4px_12px_-2px_rgba(0,0,0,0.06)]' to={'/Projects'}> View all projects <ArrowUpRight size={20} /></Link>
      </div>
      <div className='h-fit w-fit flex flex-wrap gap-4 md:gap-4 xl:gap-5 2xl:gap-8 mt-2 justify-center pb-8'>
        {projects.map((p, index) => (

          <MovieCard name={p.name} img={p.image} tech={p.tech} key={index} link={p.liveLink} />
        ))}
      </div>


    </div>
  )
}

export default Projects
