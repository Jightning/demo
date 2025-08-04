import { useState } from "react"
import type { AIChatMessageInterface } from "../types"

export const MicroArtifact = (props: {artifact: AIChatMessageInterface["content"][number]}) => {
    const [isMegaArtifactOpen, setIsMegaArtifactOpen] = useState(false)
    
    const artifact = props.artifact.artifact
    if (!artifact) return
    return (
        <div 
            className="border-1 rounded-lg border-grey-dark p-2 cursor-pointer"
            onClick={() => setIsMegaArtifactOpen(prev => !prev)}
        >
            <p className="text-md font-semibold">{artifact.name}</p>
            <p className="text-sm">{artifact.type.toUpperCase()}</p>

            {isMegaArtifactOpen && <MegaArtifact artifact={props.artifact}/>}
        </div>
    )
}

const MegaArtifact = (props: {artifact: AIChatMessageInterface["content"][number]}) => {
    return (
        <div className="absolute border-1 rounded-lg border-grey-dark p-2 cursor-pointer margin-auto top-0 left-0">

        </div>
    )
}