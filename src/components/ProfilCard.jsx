import React from 'react'

const ProfilCard = () => {
  return (
    <div 
    className='w-[530px] h-[717px] border border-gray-400 rounded-[50px] flex items-center flex-col justify-centerpx-[65px] gap-9'>

      <img src="/public/boy.png" alt="poto user" width={200} height={200} className='rounded-full' />
      <div className='w-full flex items-center flex-col gap-6 text-center'>
        <div>
          <h1>Ihza Surananda</h1>
          <h3>Frontend Dev</h3>
        </div>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro distinctio quasi quae sint ratione alias?</p>
        <a 
                href="https://gmail.com"
                className='w-[275px] py-3 bg-[#26235C] text-white rounded-[10px] block text-center'
            >
                ihzasurananda@gmail.com
            </a>

      </div>
      <div className='flex items-center gap-6'>
         <a
                href="https://twiter.com"
            >
                <img 
                    src="/public/twiter.png" 
                    alt="twiter" 
                    width={35} 
                    height={35} 
                />
            </a>
             <img 
                src="/public/twiter.png" 
                alt="twiter" 
                width={35} 
                height={35} 
            />
            <img 
                src="/public/twiter.png" 
                alt="twiter" 
                width={35} 
                height={35} 
            />
            <img 
                src="/public/twiter.png" 
                alt="twiter" 
                width={35} 
                height={35} 
            />

      </div>
    </div>
    
  )
}

export default ProfilCard
