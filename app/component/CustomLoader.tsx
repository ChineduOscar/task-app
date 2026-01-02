import { Loader2 } from 'lucide-react';

const CustomLoader = () => (
  <div className='min-h-screen bg-white flex items-center justify-center'>
    <div className='text-center'>
      <Loader2 className='w-8 h-8 animate-spin text-white  mx-auto mb-2' />
    </div>
  </div>
);

export default CustomLoader;
