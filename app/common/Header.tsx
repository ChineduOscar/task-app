import { useState } from 'react';
import MenuIcon from '../assest/MenuIcon';
import { XIcon } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import logoname from '@/app/assest/logoname.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className='relative z-50 flex items-center justify-between px-8 py-6 max-w-7xl mx-auto border-b border-white/5'>
      <Link href={'/'}>
        <div className='flex items-center'>
          <Image
            src={logoname}
            alt='FOCUSMORE'
            width={150}
            height={40}
            className='object-contain'
          />
        </div>
      </Link>

      {/* Desktop Links*/}
      <div className='hidden md:flex items-center space-x-8'>
        <Link
          href={'/login'}
          className='text-sm font-semibold text-zinc-400 hover:text-white transition-colors'
        >
          Log In
        </Link>
        <Link href={'/signup'}>
          <button className='bg-white text-black px-5 py-2 rounded-2xl text-sm font-semibold hover:bg-zinc-200 transition-all cursor-pointer'>
            Get Started Free
          </button>
        </Link>
      </div>

      {/* Mobile Toggle */}
      <div className='flex items-center gap-4 md:hidden'>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className='text-white p-1 cursor-pointer'
        >
          {isOpen ? <XIcon size={24} /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className='absolute top-full left-0 w-full bg-[#050505] border-b border-white/10 flex flex-col p-8 space-y-6 md:hidden animate-in fade-in slide-in-from-top-4 duration-300'>
          <Link
            href={'/login'}
            className='text-[22px] font-medium border-b border-white/5 pb-4 cursor-pointer'
          >
            Log In
          </Link>
          <Link href={'/signup'}>
            <button className='w-full bg-white text-black py-4 rounded-2xl font-bold cursor-pointer'>
              Get Started for Free
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Header;
