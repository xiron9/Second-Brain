import { PlusIcon } from "../icons/plusicon";

interface CardProps {
    title: string;
}

export function Card(props:CardProps){
    return <div className="p-4  bg-white rounded-md shadow-md border-gray-100 max-w-72 border">
   <div className="flex justify-between ">
     <div className="flex items-center text-md">
        <div className="text-gray-500 pr-2">
         <PlusIcon/>
        </div>
        project ideas
     </div>
     <div className="flex items-center">
        <div className="pr-2 text-gray-500">
    <PlusIcon/>
        </div>
        <div className="text-gray-500">
         <PlusIcon/>
        </div>
        
     </div>
        </div>
     <div>
       <h1 className="text-bold">{props.title}</h1>
       <h2>this is a card component</h2>
       
     </div>



    </div>
}