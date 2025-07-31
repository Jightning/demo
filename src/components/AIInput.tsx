import { useContext, useEffect, useRef, useState } from "react";
import svgPaths from "./svg-l1fb30z35a";
import { AIChatContext } from "../providers/Provider";
import { useClaudeAPI } from "../hooks/useClaudeAPI";

export default function AIInput() {
	const {isAIChatOpen, setConversation, sendMessage } = useContext(AIChatContext);
	const [inputValue, setInputValue] = useState("");
	const textBoxRef = useRef<HTMLInputElement>(null)
    const { callAPI } = useClaudeAPI()

	const handleSubmit = () => {
		if (inputValue) {
 			sendMessage(inputValue)
			setInputValue("");
		}
	}

	useEffect(() => {
		function onEnter(e: KeyboardEvent) {
			if (!isAIChatOpen) return
			if (e.key === "Enter") {
				handleSubmit()
			} else if (e.key === "Escape" && textBoxRef.current) {
				textBoxRef.current.blur()
			} else if (e.key === "/" && textBoxRef.current) {
				e.preventDefault()
				textBoxRef.current.focus()
			}
		}
		window.addEventListener("keydown", onEnter);
		return () => {
			window.removeEventListener("keydown", onEnter);
		};
	}, [inputValue, isAIChatOpen])
	
	return (
		<div className="w-full">
			<div className="w-full max-w-md mx-auto">
				<div
					className="bg-[#f5f7fa] relative rounded-[100px] w-full h-[52px]"
					data-name="search-bar"
				>
					<div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-[100px]" />
					<div className="flex flex-row items-center relative size-full h-full">
						<div className="box-border flex flex-row items-center justify-start pl-2 pr-4 py-0 relative size-full h-full w-full">
							<div
								className="basis-0 grow min-h-px min-w-px relative rounded-[80px] shrink-0 h-full"
								data-name="search-input"
							>
								<div className="relative size-full h-full">
									<div className="box-border flex flex-row gap-2.5 items-center justify-start px-3 py-0 relative w-full h-full">
										<input
											ref={textBoxRef}
											type="text"
											value={inputValue}
											onChange={(e) =>
												setInputValue(e.target.value)
											}
											placeholder="Ask your question"
											className="flex-1 bg-transparent outline-none border-none font-['Open_Sans:SemiBold',_sans-serif] font-semibold text-[#656d78] text-[16px] tracking-[0.2px] placeholder:text-[#656d78] h-full"
											style={{
												fontVariationSettings: "'wdth' 100",
											}}
										/>
									</div>
								</div>
							</div>

							<div
								className="h-5 relative shrink-0 w-5 flex items-center"
								data-name="send"
								onClick={handleSubmit}
							>
								<svg
									className="block size-full cursor-pointer"
									fill="none"
									preserveAspectRatio="none"
									viewBox="0 0 20 20"
								>
									<g id="send">
										<path
											d={svgPaths.p1b0c6d00}
											fill="var(--fill-0, #CCD1D9)"
											id="Vector"
										/>
									</g>
								</svg>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}