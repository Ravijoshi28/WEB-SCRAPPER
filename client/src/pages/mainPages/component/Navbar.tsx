import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useAuthStore } from '@/useStore/authStore';
import { Navigate, useNavigate } from 'react-router-dom'; // Import useNavigate
import { LogOut, User, LayoutDashboard, Settings, ListChecks } from 'lucide-react'; // Import icons for a better look

function Navbar() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate(); // Initialize useNavigate hook

  const logOutUser = async () => {
    await logout();
    // Use the navigate hook for programmatic navigation
    navigate("/auth", { replace: true });
  }

  // Helper for navigation
  const navigateTo = (path:any) => () => navigate(path);

  return (
    // **Design Update 1: Sleeker Shadow and Background**
    // Using a subtle blue tint on the background and a more defined shadow.
    <div className='flex h-16 items-center justify-between px-8 py-3 bg-white border-b border-gray-100 shadow-md sticky top-0 z-50'>
      
      {/* Logo Section */}
      <div className='text-2xl font-extrabold text-gray-900 tracking-wider cursor-pointer' onClick={navigateTo('/')}>
        {/* **Design Update 2: Refined Logo Style** */}
        <span className='text-blue-600'>Bora</span><span className='text-gray-900'>Scraper</span>
      </div>
      
      
      {/* Navigation Links Section */}
      {/* **Design Update 3: More modern spacing and link style** */}
      <div className='flex items-center space-x-8 text-sm font-semibold text-gray-600'>
        
        {/* Navigation Link - Dashboard */}
        <div className='group cursor-pointer' onClick={navigateTo('/')}>
          <p className='text-blue-600 transition duration-150'>
            Dashboard
          </p>
          <div className='h-0.5 bg-blue-600 w-full mt-1 rounded-full'></div>
        </div>
        
        {/* Navigation Link - Scrapers */}
        <div className='group cursor-pointer' onClick={navigateTo('/scraper')}>
          <p className='hover:text-gray-900 transition duration-150 group-hover:text-blue-600'>
            Scrapers
          </p>
          <div className='h-0.5 bg-blue-600 w-0 group-hover:w-full mt-1 rounded-full transition-all duration-300'></div>
        </div>
        
        {/* Navigation Link - Settings */}
        <div className='group cursor-pointer' onClick={navigateTo('/settings')}>
          <p className='hover:text-gray-900 transition duration-150 group-hover:text-blue-600'>
            Settings
          </p>
          <div className='h-0.5 bg-blue-600 w-0 group-hover:w-full mt-1 rounded-full transition-all duration-300'></div>
        </div>

        {/* User Profile / Popover */}
       {user &&  <Popover >
          {/* **Design Update 4: Icon-based trigger for cleaner look** */}
          <PopoverTrigger asChild>
            <button 
              className='p-2 rounded-full bg-blue-50 text-blue-600 hover:bg-blue-100 transition duration-150'
              aria-label="User Profile"
            >
              <User className='w-5 h-5'/>
            </button>
          </PopoverTrigger>
          {/* **Design Update 5: Structured Popover Content** */}
          <PopoverContent className='w-60 p-0 border-none shadow-xl rounded-xl mr-4'>
            <div className='p-4 border-b border-gray-100'>
              <p className='text-sm font-semibold text-gray-800'>
                {user.name || "User Name"} 
              </p>
              <p className='text-xs text-gray-500'>
                {user.email || "user@example.com"}
              </p>
            </div>
            
            {/* Popover Actions with Icons */}
            <div className='flex flex-col p-2 space-y-1'>
              <button className='w-full flex items-center p-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition'>
                <LayoutDashboard className='w-4 h-4 mr-2'/> Dashboard
              </button>
              <button className='w-full flex items-center p-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition'>
                <ListChecks className='w-4 h-4 mr-2'/> My Scrapers
              </button>
              <button className='w-full flex items-center p-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition'>
                <Settings className='w-4 h-4 mr-2'/> Settings
              </button>
              
              <button
                onClick={logOutUser}
                className='w-full flex items-center mt-2 p-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition font-medium'
              >
                <LogOut className='w-4 h-4 mr-2'/> Logout
              </button>
            </div>
          </PopoverContent>
        </Popover>
       }
       
      </div>
    </div>
  )
}

export default Navbar;