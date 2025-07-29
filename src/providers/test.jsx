import { useContext } from 'react'


import hawksearchHeader from './assets/hawksearch-header.svg'
import aiButton from './assets/ai-button.svg'
import sidebarMenu from './assets/sidebar-menu.svg'
import mainPageInitial from './assets/main-page-initial.svg'
import openCloseIcon from './assets/open-close-icon.svg'

import { AISection } from './components/AISection'
import { AIChatContext } from './providers/Provider'

function App() {	
    const {isAIChatOpen, setIsAIChatOpen} = useContext(AIChatContext)

    return (
        <div className="min-h-screen bg-gray-50 select-none flex flex-col">
            <div className="w-screen flex items-center justify-center top-0 z-10 h-fit" >
                <img 
                    draggable="false" 
                    src={hawksearchHeader} 
                    alt="Hawksearch Header" 
                    style={{ objectFit: 'contain', width: '100%', height: 'auto' }} />
                <img 
                    draggable="false" 
                    src={aiButton}
                    alt="AI Button" 
                    style={{ position: "absolute", right: "29%", cursor: "pointer", marginLeft: "16px" }}
                    onClick={() => setIsAIChatOpen(prev => !prev)} />
            </div>

            <div className="flex min-h-0 flex-1 h-screen" >
                <div className="h-full w-fit bg-white flex-shrink-0">
                    <img
                        draggable="false" 
                        src={sidebarMenu} 
                        alt="Sidebar Menu" 
                        style={{width: "300px"}} />
                    <img
                        draggable="false" 
                        src={openCloseIcon} 
                        alt="Open Close Icon" 
                        className='cursor-pointer relative bottom-0 right-0' />
                </div>
                <div className="flex-1 flex relative transition-all duration-500 min-h-0 h-full">
                    <div className={`overflow-auto bg-white transition-all duration-500 ${isAIChatOpen ? 'w-[calc(100%-400px)]' : 'w-full'} min-h-0`}>
                        <img draggable="false" src={mainPageInitial} alt="Main Page" className="w-full" />
                    </div>

                    <AISection />
                </div>  
            </div>
    
        </div>
    )
}

export default App