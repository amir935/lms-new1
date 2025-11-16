

import PhaseHeader from './PhaseHeader'


import { useParams } from 'next/navigation';
import PhaseMain from './PhaseMain';

import { useMain } from '@/app/context/MainContextProvider'

function PhaseDashboard() {

  const {courses} = useMain();
const {id} = useParams();

const course = courses.find((c)=> c.id ===id)

console.log(id);
    
  return (
    <div className='flex flex-col mb-30   '>
        <PhaseHeader title = {course?.title} batch={course?.batch} class={course?.class}/>
        <div className='md:ml-3 '>
          <PhaseMain />
        </div>

       
    

            

       




    </div>
  )
}

export default PhaseDashboard