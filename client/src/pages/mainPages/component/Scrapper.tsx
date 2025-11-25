import React, { useState } from 'react';
import { Search, Globe, ThumbsUp } from 'lucide-react';

function Scrapper() {
  const [url, setUrl] = useState('');
  const [isScraping, setIsScraping] = useState(false);
  const result=true;
  // Note: The original code had submit={submit()} which calls the function immediately.
  // We use onSubmit={submit} to call it only on form submission.
  const submit = (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission behavior
    
    if (!url) {
      alert("Please enter a URL.");
      return;
    }

    setIsScraping(true);
    console.log(`Attempting to scrape: ${url}`);
    
    // Simulate an async scraping process (replace with actual API call)
    setTimeout(() => {
      console.log("Scraping finished.");
      setIsScraping(false);
      // Logic to display results goes here
    }, 2000);
  };

  return (
    <div className='min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white p-4 sm:p-8 flex justify-center'>
      <div className='w-full max-w-2xl space-y-8'>
        
        {/* Header/Title */}
        <h1 className='text-3xl sm:text-4xl font-extrabold text-center text-indigo-600 dark:text-indigo-400'>
          <Search className='inline w-8 h-8 mr-2' />
          Web Scraper Tool
        </h1>
        
        {/* Input Card */}
        <div className='bg-white dark:bg-gray-800 p-6 sm:p-8 rounded-xl shadow-2xl space-y-6 border border-gray-200 dark:border-gray-700'>
          
          <p className='text-lg font-semibold flex items-center text-gray-700 dark:text-gray-300'>
            <Globe className='w-5 h-5 mr-2 text-indigo-500' />
            Enter the URL you wish to scrape:
          </p>

          <form onSubmit={submit} className='flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4'>
            {/* Input Field */}
            <input 
              className='flex-grow border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-base rounded-lg p-3 placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all'
              type="text" 
              placeholder='https://www.example.com/...' 
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              disabled={isScraping}
            />
            
            {/* Button */}
            <button 
              className='flex-shrink-0 flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg shadow-md hover:bg-indigo-700 focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 transition-all disabled:opacity-60 disabled:cursor-not-allowed'
              type='submit'
              disabled={isScraping}
            >
              {isScraping ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Scraping...
                </>
              ) : (
                <>
                  <Search className='w-5 h-5 mr-2' />
                  Scrap Now
                </>
              )}
            </button>
          </form>
        </div>
        
        {/* Results/Info Section */}
        <div className='space-y-4'>
          <h2 className='text-2xl font-semibold text-gray-800 dark:text-gray-200 border-b pb-2 border-gray-300 dark:border-gray-700'>
            Scraping Results
          </h2>
          <div className='bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 min-h-[150px] flex items-center justify-center'>
            <p className='text-gray-500 dark:text-gray-400 italic'>
              {isScraping ? (result ?(<ThumbsUp/>):"scrapping wait for result") : "Enter a URL above and click 'Scrap Now' to see the results here."}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Scrapper;