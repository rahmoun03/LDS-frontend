
import {
  Briefcase,
  Users,
  FileText,
  CheckCircle,
  ArrowRight,
  ChevronRight,
  Search,
  Plus,
  MapPin,
  TextSelect,
  Hourglass,
  MessagesSquare,
  FileCheck
} from 'lucide-react';




const clientData = [
  {
    id: 1,
    title: 'Total Applications',
    number: '12',
    icon: <TextSelect color='#A12ECD' size={25} />,
    color: '#A12ECD',
  },
  {
    id: 2,
    title: 'Active Requests',
    number: '5',
    icon: <Hourglass color='#FF5500' size={25} />,
    color: '#FF5500',

  },
  {
    id: 3,
    title: 'Interviews',
    number: '12',
    icon: <MessagesSquare color='#1F325A' size={25} />,
    color: '#1F325A',

  },
  {
    id: 4,
    title: 'Hires',
    number: '2',
    icon: <FileCheck color='#099250' size={25} />,
    color: '#099250',

  }
]


export const CartDash = () => {
  return (
    <div className='flex  gap-5 flex-wrap'>
      {
        clientData.map((rec, index) => (
          <div key={index} className='flex-1 flex-row bg-white border-1 border-gray-400 rounded-sm items-center px-5 py-5'>
            <div className='flex flex-row gap-4 items-center justify-between '>
              <div>
                <h1
                  style={{
                    color: `${rec.color}`
                  }}
                  className={`font-bold`}>{rec.title}</h1>
                <h1 className='text-black font-bold'>{rec.number}</h1>
              </div>
              <div
                style={{
                  backgroundColor: `${rec.color}30`,
                  color: `${rec.color}`
                }}
                className={` w-15 h-15 rounded-full flex items-center justify-center`}>
                {rec.icon}
              </div>
            </div>
          </div>
        ))
      }
    </div>
  )
}