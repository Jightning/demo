import { useContext, useState } from 'react'

import hawksearchHeader from './assets/hawksearch-header.svg'
import aiButton from './assets/ai-button.svg'
import sidebarMenu from './assets/sidebar-menu.svg'
import mainPageInitial from './assets/main-page-initial.svg'
import openCloseIcon from './assets/open-close-icon.svg'

import { AISection } from './components/AISection'
import { AIChatContext } from './providers/Provider'

function App() { 
    const {isAIChatOpen, setIsAIChatOpen} = useContext(AIChatContext)
    // AI section width state is lifted here
    const [aiSectionWidth, setAISectionWidth] = useState(400);

    // When AI section is too wide, stack vertically
    const stackVertically = aiSectionWidth > window.innerWidth * 0.6;

    return (
        <div className="h-screen w-screen flex flex-col">
            <div className="relative w-full flex items-center bg-white z-10">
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

            <div className={`flex min-h-0 flex-1 h-screen${stackVertically ? ' flex-col-reverse' : ''}`} >
                <div className="h-full w-fit bg-white flex-shrink-0 relative border-r-1 border-grey-lighter">
                    <img
                        draggable="false" 
                        src={sidebarMenu} 
                        alt="Sidebar Menu" 
                        className='w-[300px]' />
                    <img
                        draggable="false" 
                        src={openCloseIcon} 
                        alt="Open Close Icon" 
                        className='cursor-pointer absolute right-0 bottom-0'
                    />
                </div>
                <div className={`flex-1 flex relative transition-all duration-500 min-h-0 h-full${stackVertically ? ' flex-col-reverse' : ''}`}>
                    <div
                        className={`overflow-auto bg-white transition-all duration-500 min-h-0`}
                        style={
                            isAIChatOpen && !stackVertically
                                ? { width: `calc(100% - ${aiSectionWidth}px)` }
                                : { width: '100%' }
                        }
                    >
                        <img draggable="false" src={mainPageInitial} alt="Main Page" className="w-full" />
                    </div>
                    <AISection width={aiSectionWidth} setWidth={setAISectionWidth} />
                </div>  
            </div>
        </div>
    )
}

export default App