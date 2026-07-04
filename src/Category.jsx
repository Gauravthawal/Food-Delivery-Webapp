import { TiThLarge } from "react-icons/ti";
import { PiCoffeeFill, PiBowlFoodFill } from "react-icons/pi";
import { GiNoodles , GiFullPizza } from "react-icons/gi";
import { FaBurger } from "react-icons/fa6";
import { TbMeat } from "react-icons/tb";
export const categories =[
    {
        id:0,
        name :"ALL",
        icon :<TiThLarge className='w-[60px] h-[60px] text-green-600' />
    }
 ,
 {
    id: 1,
    name: "Breakfast",
    icon: <PiCoffeeFill className='w-[60px] h-[60px] text-green-600' />
  },
,
  {
    id: 2,
    name: "Soups",
    icon: <PiBowlFoodFill className='w-[60px] h-[60px] text-green-600' />
  }
  ,
 {
    id: 3,
    name: "Pasta",
    icon: <GiNoodles className='w-[60px] h-[60px] text-green-600' />
  },
  {
    id: 4,
    name: "Main Course",
    icon: <TbMeat className='w-[60px] h-[60px] text-green-600' />
  },
  {
    id: 5,
    name: "Pizza",
    icon: <GiFullPizza className='w-[60px] h-[60px] text-green-600' />
  },
  {
    id: 6,
    name: "Burger",
    icon: <FaBurger className='w-[60px] h-[60px] text-green-600' />
  }
]