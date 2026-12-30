import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import MovieCard from '../components/project/MovieCard';
import {ArrowUpRight} from 'lucide-react'
import { Link } from 'react-router-dom';

const Projects = () => {
  const projects = [
    {
      name: "Movie App",
      image: "/movie-app.png",
      liveLink: "https://movies-hub-vert-xi.vercel.app/",
      labels: [
        "Movie Recommendation",
      ],
      tech: [
        "React",
        "Tailwind CSS",
      ],
    },
    {
      name: "Pomoductivity",
      image: "/pomoductivity-pro.png",
      liveLink: "https://pomoductivity-pro.vercel.app/",
      labels: [
        "Pomodoro",
        "Dashboard",
      ],
      tech: [
        "React",
        "Tailwind CSS",
      ],
    },
    {
      name: "Habitly",
      image: "/Habit-tracker.png",
      liveLink: "https://habitly-areeb-baig.vercel.app/",
      labels: [
        "Habit Tracker",
        "Dashboard",
      ],
      tech: [
        "HTML",
        "CSS",
        "JavaScript",
      ],
    },
    {
      name: "Expenso",
      image: "/expenso.png",
      liveLink: "https://expenso-areeb-baig.vercel.app/",
      labels: [
        "Expense Tracker",
        "Dashboard",
      ],
      tech: [
        "HTML",
        "CSS",
        "JavaScript",
      ],
    },
  ];
  return (
    <div className='min-h-[70vh] w-full flex px-2 xl:px-4 2xl:px-8 flex-col mb-4 scroll-mt-18 md:scroll-mt-0 relative pt-10 bg-[#F7F7F7]' id='projects'>
      <div className='uppercase text-4xl md:text-6xl font-semibold mb-5'>Projects</div>
      
      <div className='h-fit w-fit flex flex-wrap gap-4 md:gap-4 xl:gap-5 2xl:gap-8 mt-4 justify-center pb-8'>
        {projects.map((p, index) => (

          <MovieCard name={p.name} img={p.image} labels={p.labels} tech={p.tech} key={index} link={p.liveLink} />
        ))}
      </div>
        <Link className='my-4 md:text-lg rounded-xl h-fit w-fit px-2 py-1 absolute top-10 right-2 md:right-[15vw]  flex gap-1 items-center bg-white text-black 
            cursor-pointer transition duration-300 ease-in hover:bg-black hover:text-white font-semibold select-none shadow-[0_4px_12px_-2px_rgba(0,0,0,0.06)]' to={'/Projects'}> View all projects <ArrowUpRight size={20} /></Link>
     
        
    </div>
  )
}

export default Projects
