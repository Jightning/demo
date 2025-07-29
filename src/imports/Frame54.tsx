import svgPaths from "./svg-za3kl101pk";
import imgWhatDoYouWantToDo from "figma:asset/4e00dd4bf4c3c9472906c99fa335ddeda302724c.png";
import imgScreenshot20250707At43631Pm1 from "figma:asset/a5db0a0b966c5e8c8c08a5f8458f20a56f0412ee.png";
import imgScreenshot20250707At43640Pm1 from "figma:asset/d29395da0f5a94aab3d94b5b18748639de3145d8.png";
import imgScreenshot20250707At43702Pm1 from "figma:asset/c646c4c2ee23c729f9147d24786a2eaae7a37cf1.png";

function Frame1() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[5px] items-start justify-start leading-[0] p-0 relative shrink-0 text-[#152637] text-left text-nowrap tracking-[0.2px]">
      <div className="font-['Figtree:SemiBold',_sans-serif] font-semibold relative shrink-0 text-[24px]">
        <p className="adjustLetterSpacing block leading-[normal] text-nowrap whitespace-pre">
          Hi Deveshi!
        </p>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal relative shrink-0 text-[14px]">
        <p className="adjustLetterSpacing block leading-[1.4] text-nowrap whitespace-pre">
          Lorem ipsum dolor sit amet consectetur.
        </p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Content"
    >
      <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#152637] text-[17px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          Resources to get started
        </p>
      </div>
    </div>
  );
}

function IconTechnologySnippet() {
  return (
    <div
      className="relative shrink-0 size-6"
      data-name="icon / technology / snippet"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="icon / technology / snippet">
          <g id="Vector">
            <path
              clipRule="evenodd"
              d={svgPaths.p3533b820}
              fill="var(--fill-0, #FF7416)"
              fillRule="evenodd"
            />
            <path d={svgPaths.p706f100} fill="var(--fill-0, #FF7416)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Heder() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="heder"
    >
      <IconTechnologySnippet />
      <div className="basis-0 font-['Figtree:SemiBold',_sans-serif] font-semibold grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#152637] text-[15px] text-left tracking-[0.2px]">
        <p className="block leading-none">Developer Docs</p>
      </div>
    </div>
  );
}

function Paragraph() {
  return (
    <div className="relative shrink-0 w-full" data-name="paragraph">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start pl-0 pr-4 py-0 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">{`You'll find comprehensive guides and documentation to help you get started.`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Content"
    >
      <Heder />
      <Paragraph />
    </div>
  );
}

function Card() {
  return (
    <div
      className="backdrop-blur-[5px] backdrop-filter basis-0 bg-gradient-to-b from-[#ffffff4d] grow min-h-px min-w-px relative rounded-2xl shrink-0 to-[#ffffff1a]"
      data-name="card"
    >
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col items-start justify-start p-[24px] relative w-full">
          <Content1 />
        </div>
      </div>
    </div>
  );
}

function IconTechnologyPageContent() {
  return (
    <div
      className="relative shrink-0 size-6"
      data-name="icon / technology / page-content"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="icon / technology / page-content">
          <g id="Vector">
            <path d={svgPaths.p27129bc0} fill="var(--fill-0, #FF7416)" />
            <path d={svgPaths.ped8a680} fill="var(--fill-0, #FF7416)" />
            <path
              clipRule="evenodd"
              d={svgPaths.p3bad1000}
              fill="var(--fill-0, #FF7416)"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.pb62c100}
              fill="var(--fill-0, #FF7416)"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p1d7f4500}
              fill="var(--fill-0, #FF7416)"
              fillRule="evenodd"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Heder1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="heder"
    >
      <IconTechnologyPageContent />
      <div className="basis-0 font-['Figtree:SemiBold',_sans-serif] font-semibold grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#152637] text-[15px] text-left tracking-[0.2px]">
        <p className="block leading-none">User Guide</p>
      </div>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="relative shrink-0 w-full" data-name="paragraph">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start pl-0 pr-4 py-0 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">
              Explore the platform and improve your usage with helpful videos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content2() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Content"
    >
      <Heder1 />
      <Paragraph1 />
    </div>
  );
}

function Card4() {
  return (
    <div
      className="backdrop-blur-[5px] backdrop-filter basis-0 bg-gradient-to-b from-[#ffffff4d] grow min-h-px min-w-px relative rounded-2xl self-stretch shrink-0 to-[#ffffff1a]"
      data-name="card"
    >
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col items-start justify-start p-[24px] relative size-full">
          <Content2 />
        </div>
      </div>
    </div>
  );
}

function IconNavigationPerformance() {
  return (
    <div
      className="relative shrink-0 size-6"
      data-name="icon / navigation / performance"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <g id="icon / navigation / performance">
          <path
            clipRule="evenodd"
            d={svgPaths.p331e3200}
            fill="var(--fill-0, #FF7416)"
            fillRule="evenodd"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Heder2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="heder"
    >
      <IconNavigationPerformance />
      <div className="basis-0 font-['Figtree:SemiBold',_sans-serif] font-semibold grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#152637] text-[15px] text-left tracking-[0.2px]">
        <p className="block leading-none">eCommerce 360</p>
      </div>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="relative shrink-0 w-full" data-name="paragraph">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start pl-0 pr-4 py-0 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">
              Attract, engage and convert your target audience with our suite of
              products.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Content3() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Content"
    >
      <Heder2 />
      <Paragraph2 />
    </div>
  );
}

function Card5() {
  return (
    <div
      className="backdrop-blur-[5px] backdrop-filter basis-0 bg-gradient-to-b from-[#ffffff4d] grow min-h-px min-w-px relative rounded-2xl shrink-0 to-[#ffffff1a]"
      data-name="card"
    >
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col items-start justify-start p-[24px] relative w-full">
          <Content3 />
        </div>
      </div>
    </div>
  );
}

function Row1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-6 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Row 1"
    >
      <Card />
      <Card4 />
      <Card5 />
    </div>
  );
}

function Cards() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-6 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="Cards"
    >
      <Row1 />
    </div>
  );
}

function WhatDoYouWantToDo() {
  return (
    <div
      className="bg-center bg-cover bg-no-repeat relative rounded-2xl shrink-0 w-full"
      data-name="What do you want to do?"
      style={{ backgroundImage: `url('${imgWhatDoYouWantToDo}')` }}
    >
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-center justify-start p-[24px] relative w-full">
          <Content />
          <Cards />
        </div>
      </div>
    </div>
  );
}

function LogoWoorankWhite() {
  return (
    <div
      className="h-5 relative shrink-0 w-[107.535px]"
      data-name="logo / woorank white"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 108 20"
      >
        <g clipPath="url(#clip0_1_993)" id="logo / woorank white">
          <g id="woorank">
            <path
              clipRule="evenodd"
              d={svgPaths.p3031fb80}
              fill="#AAB2BD"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p15355180}
              fill="#AAB2BD"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p256d9740}
              fill="#AAB2BD"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p2b525e00}
              fill="#AAB2BD"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p87aba00}
              fill="#AAB2BD"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p39358100}
              fill="#AAB2BD"
              fillRule="evenodd"
            />
          </g>
        </g>
        <defs>
          <clipPath id="clip0_1_993">
            <rect fill="white" height="20" width="107.535" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconArrowChevronDown() {
  return (
    <div
      className="relative shrink-0 size-[22px]"
      data-name="icon / arrow  / chevron-down"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 22 22"
      >
        <g id="icon / arrow  / chevron-down">
          <path
            clipRule="evenodd"
            d={svgPaths.p19591c80}
            fill="var(--fill-0, #AAB2BD)"
            fillRule="evenodd"
            id="Vector (Stroke)"
          />
        </g>
      </svg>
    </div>
  );
}

function WoorankWrap() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-end p-0 relative shrink-0 w-[308.768px]"
      data-name="woorank-wrap"
    >
      <LogoWoorankWhite />
      <IconArrowChevronDown />
    </div>
  );
}

function WidgetHeader() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget-header"
    >
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-between p-[16px] relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#152637] text-[17px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
              Actionable Insights That Help Optimize Your Online Sales
            </p>
          </div>
          <WoorankWrap />
        </div>
      </div>
    </div>
  );
}

function TitleWrap() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-6 items-start justify-center p-0 relative shrink-0 w-full"
      data-name="title-wrap"
    >
      <Frame1 />
      <WhatDoYouWantToDo />
      <WidgetHeader />
    </div>
  );
}

function Frame11() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start leading-[0] p-0 relative shrink-0 text-[#353b48] text-left w-full">
      <div className="font-['Figtree:Medium',_sans-serif] font-medium relative shrink-0 text-[17px] text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          Indexing status
        </p>
      </div>
      <div
        className="font-['Figtree:SemiBold',_sans-serif] font-semibold min-w-full relative shrink-0 text-[0px]"
        style={{ width: "min-content" }}
      >
        <p className="leading-none text-[13px]">
          <span className="text-[#656d78]">Total items count:</span>
          <span className="text-[#aab2bd]"> </span>
          <span className="text-[#656d78]">2,794</span>
        </p>
      </div>
    </div>
  );
}

function IconArrowChevronDownSmall() {
  return (
    <div
      className="relative shrink-0 size-[18px]"
      data-name="icon / arrow  / chevron-down small"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="icon / arrow  / chevron-down small">
          <path
            clipRule="evenodd"
            d={svgPaths.p204a0700}
            fill="var(--fill-0, #AAB2BD)"
            fillRule="evenodd"
            id="Vector (Stroke)"
          />
        </g>
      </svg>
    </div>
  );
}

function LoggleHeader() {
  return (
    <div
      className="relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full"
      data-name="loggle-header"
    >
      <div className="absolute border-[#f5f7fa] border-[1px_1px_0px] border-solid inset-0 pointer-events-none rounded-tl-[8px] rounded-tr-[8px]" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-between pl-4 pr-2 py-2 relative w-full">
          <div className="basis-0 font-['Figtree:SemiBold',_sans-serif] font-semibold grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#656d78] text-[13px] text-left">
            <p className="block leading-none">Last Execution</p>
          </div>
          <IconArrowChevronDownSmall />
        </div>
      </div>
    </div>
  );
}

function TogglePanel() {
  return (
    <div
      className="bg-[#f5f7fa] box-border content-stretch flex flex-col items-center justify-start overflow-clip p-0 relative rounded-lg shrink-0 w-full"
      data-name="toggle-panel"
    >
      <LoggleHeader />
    </div>
  );
}

function IconArrowChevronDownSmall1() {
  return (
    <div
      className="relative shrink-0 size-[18px]"
      data-name="icon / arrow  / chevron-down small"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 18 18"
      >
        <g id="icon / arrow  / chevron-down small">
          <path
            clipRule="evenodd"
            d={svgPaths.p204a0700}
            fill="var(--fill-0, #AAB2BD)"
            fillRule="evenodd"
            id="Vector (Stroke)"
          />
        </g>
      </svg>
    </div>
  );
}

function LoggleHeader1() {
  return (
    <div
      className="relative rounded-tl-[8px] rounded-tr-[8px] shrink-0 w-full"
      data-name="loggle-header"
    >
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-between pl-4 pr-2 py-2 relative w-full">
          <div className="basis-0 font-['Figtree:SemiBold',_sans-serif] font-semibold grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#656d78] text-[13px] text-left">
            <p className="block leading-none">Swap Index</p>
          </div>
          <IconArrowChevronDownSmall1 />
        </div>
      </div>
    </div>
  );
}

function TogglePanel1() {
  return (
    <div
      className="bg-[#f5f7fa] box-border content-stretch flex flex-col items-center justify-start overflow-clip p-0 relative rounded-lg shrink-0 w-full"
      data-name="toggle-panel"
    >
      <LoggleHeader1 />
    </div>
  );
}

function Frame13() {
  return (
    <div className="box-border content-stretch flex flex-col gap-[5px] items-start justify-start p-0 relative shrink-0 w-full">
      <TogglePanel />
      <TogglePanel1 />
    </div>
  );
}

function Widget() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-4 items-start justify-center px-6 py-4 relative w-full">
          <Frame11 />
          <Frame13 />
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Group3() {
  return (
    <div className="[grid-area:1_/_1] h-[189px] ml-[35.461px] mt-0 relative w-[372.54px]">
      <div className="absolute bottom-0 left-0 right-[-0.372%] top-0">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 374 189"
        >
          <g id="Group 3">
            <line
              id="Line 1"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="0.5"
              x2="0.5"
              y2="182"
            />
            <line
              id="Line 2"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="63.0526"
              x2="63.0526"
              y2="182"
            />
            <line
              id="Line 3"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="124.013"
              x2="124.013"
              y2="182"
            />
            <line
              id="Line 4"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="186.765"
              x2="186.765"
              y2="182"
            />
            <line
              id="Line 5"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="249.317"
              x2="249.317"
              y2="182"
            />
            <line
              id="Line 6"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="310.477"
              x2="310.477"
              y2="182"
            />
            <line
              id="Line 7"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="373.029"
              x2="373.029"
              y2="182"
            />
            <g id="Group 5">
              <path
                d={svgPaths.pcd59e40}
                id="Vector 2"
                stroke="var(--stroke-0, #00C622)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
              />
              <path
                d={svgPaths.p1af129c0}
                fill="url(#paint0_linear_1_963)"
                id="Vector 3"
              />
            </g>
          </g>
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="paint0_linear_1_963"
              x1="186.27"
              x2="186.27"
              y1="54"
              y2="189"
            >
              <stop stopColor="#00C622" stopOpacity="0.3" />
              <stop offset="1" stopColor="#00C622" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame9() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col font-['Figtree:Regular',_sans-serif] font-normal gap-[46px] items-start justify-start leading-[0] ml-0 mt-0 p-0 relative text-[#656d78] text-[11px] text-center tracking-[0.2px] w-[23.388px]">
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">40</p>
      </div>
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">30</p>
      </div>
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">20</p>
      </div>
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">10</p>
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-row font-['Figtree:Regular',_sans-serif] font-normal items-start justify-between leading-[0] ml-[35.461px] mt-[198px] p-0 relative text-[#656d78] text-[11px] text-center text-nowrap tracking-[0.2px] w-[369.199px]">
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          June 28
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 1
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 4
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 7
        </p>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] ml-[88.849px] mt-[129px] place-items-start relative">
      <div
        className="[grid-area:1_/_1] bg-[#ffffff] h-[41px] ml-0 mt-0 rounded-lg w-[106.917px]"
        data-name="Rounded rectangle"
      />
      <div className="[grid-area:1_/_1] font-['Figtree:SemiBold',_sans-serif] font-semibold h-[21.288px] ml-[54.351px] mt-[1.577px] relative text-[#000000] text-[20px] text-center tracking-[0.2px] translate-x-[-50%] w-[41.764px]">
        <p className="adjustLetterSpacing block leading-[normal]">21</p>
      </div>
      <div className="[grid-area:1_/_1] font-['Figtree:Regular',_sans-serif] font-normal h-[11px] ml-[53.427px] mt-[23px] relative text-[#000000] text-[11px] text-center tracking-[0.2px] translate-x-[-50%] w-[96.894px]">
        <p className="adjustLetterSpacing block leading-none">on June 30</p>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 w-full">
      <Group3 />
      <Frame9 />
      <Frame10 />
      <Group7 />
      <div className="[grid-area:1_/_1] h-[17px] ml-[133.673px] mt-[104px] relative w-[16.589px]">
        <div className="absolute bottom-[-23.529%] left-[-24.112%] right-[-24.112%] top-[-23.529%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 25 25"
          >
            <g filter="url(#filter0_d_1_996)" id="Ellipse 13">
              <ellipse
                cx="12.2946"
                cy="12.5"
                fill="var(--fill-0, white)"
                rx="8.29462"
                ry="8.5"
              />
              <path
                d={svgPaths.p18435400}
                stroke="var(--stroke-0, #00C622)"
                strokeWidth="2"
              />
            </g>
            <defs>
              <filter
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
                height="25"
                id="filter0_d_1_996"
                width="24.5892"
                x="0"
                y="0"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                  in="SourceAlpha"
                  result="hardAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                />
                <feOffset />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                />
                <feBlend
                  in2="BackgroundImageFix"
                  mode="normal"
                  result="effect1_dropShadow_1_996"
                />
                <feBlend
                  in="SourceGraphic"
                  in2="effect1_dropShadow_1_996"
                  mode="normal"
                  result="shape"
                />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
    </div>
  );
}

function Widget1() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center leading-[0] px-6 py-4 relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium relative shrink-0 text-[#152637] text-[17px] text-left tracking-[0.2px] w-full">
            <p className="block leading-[normal]">Unique Users - Daily</p>
          </div>
          <Group8 />
          <div className="font-['Figtree:Regular',_sans-serif] font-normal relative shrink-0 text-[#f56200] text-[13px] text-center tracking-[0.2px] w-full">
            <p className="block leading-none">View full report</p>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Chart() {
  return (
    <div
      className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
      data-name="Chart"
    >
      <div
        className="[grid-area:1_/_1] h-[35.231px] ml-[21.088px] mt-[112.37px] relative w-[92.916px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 93 36"
        >
          <path
            d={svgPaths.p2c6e0500}
            fill="var(--fill-0, black)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[49.915px] ml-[101.69px] mt-[84.797px] relative w-[41.175px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 42 50"
        >
          <path
            d={svgPaths.p37dbcf40}
            fill="var(--fill-0, #FEE5E5)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[34.917px] ml-[21.088px] mt-[112.37px] relative w-[46.065px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 47 35"
        >
          <path
            d={svgPaths.p17584db0}
            fill="var(--fill-0, #F50000)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[36.249px] ml-[9.209px] mt-[13.901px] relative w-[35.984px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 36 37"
        >
          <path
            d={svgPaths.p22726180}
            fill="var(--fill-0, #E8F3FD)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[24.643px] ml-[33.027px] mt-[7.229px] relative w-[22.667px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 23 25"
        >
          <path
            d={svgPaths.p31173000}
            fill="var(--fill-0, #FF7416)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[22.355px] ml-[48.438px] mt-[4.095px] relative w-[17.471px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 18 23"
        >
          <path
            d={svgPaths.p25ce0a00}
            fill="var(--fill-0, #FFF6E5)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[30.866px] ml-0 mt-[67.773px] relative w-[22.721px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 23 31"
        >
          <path
            d={svgPaths.p35a7c680}
            fill="var(--fill-0, #E5F9E8)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[36.419px] ml-[3.51px] mt-[91.642px] relative w-[32.876px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 33 37"
        >
          <path
            d={svgPaths.p31e2d000}
            fill="var(--fill-0, #00C622)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[33.369px] ml-[0.387px] mt-[36.849px] relative w-[27.781px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 28 34"
        >
          <path
            d={svgPaths.p3b090600}
            fill="var(--fill-0, #119FF7)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[88.537px] ml-[63.804px] mt-0 relative w-[83.796px]"
        data-name="Subtract"
      >
        <div className="absolute bottom-[-11.887%] left-[-8.69%] right-[-8.592%] top-[-4.517%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 99 104"
          >
            <g filter="url(#filter0_d_1_887)" id="Subtract">
              <mask
                fill="black"
                height="91"
                id="path-1-outside-1_1_887"
                maskUnits="userSpaceOnUse"
                width="86"
                x="7"
                y="3.00057"
              >
                <rect fill="white" height="91" width="86" x="7" y="3.00057" />
                <path d={svgPaths.p13ec9000} />
              </mask>
              <path d={svgPaths.p13ec9000} fill="var(--fill-0, #FFA700)" />
              <path
                d={svgPaths.p38912800}
                fill="var(--stroke-0, #FFA700)"
                mask="url(#path-1-outside-1_1_887)"
              />
            </g>
            <defs>
              <filter
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
                height="103.062"
                id="filter0_d_1_887"
                width="98.2778"
                x="0.718002"
                y="0.000566959"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                  in="SourceAlpha"
                  result="hardAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                />
                <feOffset dy="3.2" />
                <feGaussianBlur stdDeviation="3.2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                />
                <feBlend
                  in2="BackgroundImageFix"
                  mode="normal"
                  result="effect1_dropShadow_1_887"
                />
                <feBlend
                  in="SourceGraphic"
                  in2="effect1_dropShadow_1_887"
                  mode="normal"
                  result="shape"
                />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <div className="[grid-area:1_/_1] font-['Manrope:SemiBold',_sans-serif] font-semibold ml-[76.5px] mt-[58.6px] relative text-[#000000] text-[0px] text-center text-nowrap tracking-[0.2px] translate-x-[-50%]">
        <p className="leading-[32px] whitespace-pre">
          <span className="text-[32px]">24</span>
          <span className="adjustLetterSpacing text-[16px]">%</span>
        </p>
      </div>
    </div>
  );
}

function Frame12() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #FFA700)"
            id="Ellipse 9"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          1157
        </p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #FF7416)"
            id="Ellipse 7"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          Copper cable
        </p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, black)"
            id="Ellipse 8"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          fuse
        </p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #00C622)"
            id="Ellipse 9"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          safety switch
        </p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #E5F9E8)"
            id="Ellipse 7"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          led dimmable
        </p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #119FF7)"
            id="Ellipse 8"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          ge industrial tg..
        </p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #E8F3FD)"
            id="Ellipse 9"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          GE copper wire
        </p>
      </div>
    </div>
  );
}

function Frame8() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #FEE5E5)"
            id="Ellipse 9"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          wire
        </p>
      </div>
    </div>
  );
}

function Frame24() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #F50000)"
            id="Ellipse 7"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          240 volt
        </p>
      </div>
    </div>
  );
}

function Frame25() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #FFF6E5)"
            id="Ellipse 8"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          copper
        </p>
      </div>
    </div>
  );
}

function Frame26() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0">
      <Frame12 />
      <Frame2 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
      <Frame7 />
      <Frame8 />
      <Frame24 />
      <Frame25 />
    </div>
  );
}

function Frame16() {
  return (
    <div className="box-border content-stretch flex flex-row gap-6 items-start justify-center p-0 relative shrink-0 w-full">
      <Chart />
      <Frame26 />
    </div>
  );
}

function Widget2() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center px-6 py-4 relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#152637] text-[17px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
              Top 10 Keyword Searches
            </p>
          </div>
          <Frame16 />
          <div
            className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#f56200] text-[13px] text-center tracking-[0.2px]"
            style={{ width: "min-content" }}
          >
            <p className="block leading-none">View full report</p>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Group4() {
  return (
    <div className="[grid-area:1_/_1] h-[189px] ml-[35.262px] mt-[0.4px] relative w-[372.739px]">
      <div className="absolute bottom-0 left-0 right-[-0.359%] top-0">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 375 189"
        >
          <g id="Group 3">
            <line
              id="Line 1"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="0.5"
              x2="0.5"
              y2="182"
            />
            <line
              id="Line 2"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="63.0526"
              x2="63.0526"
              y2="182"
            />
            <line
              id="Line 3"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="124.213"
              x2="124.213"
              y2="182"
            />
            <line
              id="Line 4"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="186.765"
              x2="186.765"
              y2="182"
            />
            <line
              id="Line 5"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="249.518"
              x2="249.518"
              y2="182"
            />
            <line
              id="Line 6"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="310.676"
              x2="310.676"
              y2="182"
            />
            <line
              id="Line 7"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="373.231"
              x2="373.231"
              y2="182"
            />
            <g id="Group 5">
              <path
                d={svgPaths.p4b121a0}
                id="Vector 2"
                stroke="var(--stroke-0, #119FF7)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
              />
              <path
                d={svgPaths.p18748300}
                fill="url(#paint0_linear_1_872)"
                id="Vector 3"
              />
            </g>
            <g id="Group 2">
              <ellipse
                cx="334.645"
                cy="70.5996"
                fill="var(--fill-0, #119FF7)"
                id="Ellipse 11"
                rx="7.93415"
                ry="8"
              />
              <ellipse
                cx="334.654"
                cy="70.5996"
                fill="var(--fill-0, white)"
                id="Ellipse 10"
                rx="5.95111"
                ry="6"
              />
            </g>
          </g>
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="paint0_linear_1_872"
              x1="186.369"
              x2="186.369"
              y1="13.5996"
              y2="189"
            >
              <stop stopColor="#119FF7" stopOpacity="0.3" />
              <stop offset="1" stopColor="#119FF7" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame27() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col font-['Figtree:Regular',_sans-serif] font-normal gap-[46px] items-start justify-start leading-[0] ml-0 mt-0 p-0 relative text-[#656d78] text-[11px] text-center tracking-[0.2px] w-[23.398px]">
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">40</p>
      </div>
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">30</p>
      </div>
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">20</p>
      </div>
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">10</p>
      </div>
    </div>
  );
}

function Frame28() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-row font-['Figtree:Regular',_sans-serif] font-normal items-start justify-between leading-[0] ml-[35.262px] mt-[198.4px] p-0 relative text-[#656d78] text-[11px] text-center text-nowrap tracking-[0.2px] w-[369.396px]">
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          June 28
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 1
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 4
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 7
        </p>
      </div>
    </div>
  );
}

function Group16() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] ml-[298.623px] mt-[91px] place-items-start relative">
      <div
        className="[grid-area:1_/_1] bg-[#ffffff] h-[41px] ml-0 mt-0 rounded-lg w-[106.965px]"
        data-name="Rounded rectangle"
      />
      <div className="[grid-area:1_/_1] font-['Figtree:SemiBold',_sans-serif] font-semibold h-[21.288px] ml-[54.361px] mt-[1.577px] relative text-[#000000] text-[20px] text-center tracking-[0.2px] translate-x-[-50%] w-[41.784px]">
        <p className="adjustLetterSpacing block leading-[normal]">35</p>
      </div>
      <div className="[grid-area:1_/_1] font-['Figtree:Regular',_sans-serif] font-normal h-[11px] ml-[55.165px] mt-[23px] relative text-[#000000] text-[11px] text-center tracking-[0.2px] translate-x-[-50%] w-[93.595px]">
        <p className="adjustLetterSpacing block leading-none">on June 27</p>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 w-full">
      <Group4 />
      <Frame27 />
      <Frame28 />
      <Group16 />
    </div>
  );
}

function Widget3() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center leading-[0] px-6 py-4 relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium relative shrink-0 text-[#152637] text-[17px] text-left tracking-[0.2px] w-full">
            <p className="block leading-[normal]">Clicks - Daily</p>
          </div>
          <Group6 />
          <div className="font-['Figtree:Regular',_sans-serif] font-normal relative shrink-0 text-[#f56200] text-[13px] text-center tracking-[0.2px] w-full">
            <p className="block leading-none">View full report</p>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Group17() {
  return (
    <div className="[grid-area:1_/_1] h-[182px] ml-[45.422px] mt-0 relative w-[362.578px]">
      <div className="absolute bottom-0 left-0 right-[-0.276%] top-0">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 364 182"
        >
          <g id="Group 3">
            <line
              id="Line 1"
              stroke="var(--stroke-0, #F5F7FA)"
              x1="0.5"
              x2="0.5"
              y2="182"
            />
            <line
              id="Line 2"
              stroke="var(--stroke-0, #F5F7FA)"
              x1="61.4609"
              x2="61.4609"
              y2="182"
            />
            <line
              id="Line 3"
              stroke="var(--stroke-0, #F5F7FA)"
              x1="120.828"
              x2="120.828"
              y2="182"
            />
            <line
              id="Line 4"
              stroke="var(--stroke-0, #F5F7FA)"
              x1="181.789"
              x2="181.789"
              y2="182"
            />
            <line
              id="Line 5"
              stroke="var(--stroke-0, #F5F7FA)"
              x1="242.75"
              x2="242.75"
              y2="182"
            />
            <line
              id="Line 6"
              stroke="var(--stroke-0, #F5F7FA)"
              x1="302.117"
              x2="302.117"
              y2="182"
            />
            <line
              id="Line 7"
              stroke="var(--stroke-0, #F5F7FA)"
              x1="363.078"
              x2="363.078"
              y2="182"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame29() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col font-['Figtree:Regular',_sans-serif] font-normal gap-[46px] items-start justify-start ml-0 mt-0 p-0 relative text-[#656d78] text-[11px] text-center tracking-[0.2px] w-[22.757px]">
      <div className="relative shrink-0 text-nowrap">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          2.5
        </p>
      </div>
      <div
        className="min-w-full relative shrink-0"
        style={{ width: "min-content" }}
      >
        <p className="block leading-none">2</p>
      </div>
      <div
        className="min-w-full relative shrink-0"
        style={{ width: "min-content" }}
      >
        <p className="block leading-none">1.5</p>
      </div>
      <div
        className="min-w-full relative shrink-0"
        style={{ width: "min-content" }}
      >
        <p className="block leading-none">1</p>
      </div>
    </div>
  );
}

function Frame30() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-row font-['Figtree:Regular',_sans-serif] font-normal items-start justify-between ml-[45.82px] mt-[197.599px] p-0 relative text-[#656d78] text-[11px] text-center text-nowrap tracking-[0.2px] w-[362.124px]">
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          June 28
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 1
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 4
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 7
        </p>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] ml-0 mt-0 place-items-start relative">
      <Group17 />
      <Frame29 />
      <Frame30 />
    </div>
  );
}

function Chart1() {
  return (
    <div
      className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 w-full"
      data-name="Chart"
    >
      <div className="[grid-area:1_/_1] bg-[#f5f7fa] h-[182px] ml-[56.977px] mt-0 rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#f5f7fa] h-[182px] ml-[117.141px] mt-0 rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#f5f7fa] h-[182px] ml-[177.105px] mt-0 rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#f5f7fa] h-[182px] ml-[237.27px] mt-0 rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#f5f7fa] h-[182px] ml-[297.434px] mt-0 rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#f5f7fa] h-[182px] ml-[357.598px] mt-0 rounded w-[39.012px]" />
      <Group9 />
      <div className="[grid-area:1_/_1] bg-[#ff7416] h-[123px] ml-[56.977px] mt-[59px] rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#ff7416] h-[37px] ml-[117.141px] mt-[145px] rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#ff7416] h-[29px] ml-[177.105px] mt-[153px] rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#ff7416] h-[152px] ml-[237.27px] mt-[30px] rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#ff7416] h-[81px] ml-[297.434px] mt-[101px] rounded w-[39.012px]" />
      <div className="[grid-area:1_/_1] bg-[#ff7416] h-[163px] ml-[357.598px] mt-[19px] rounded w-[39.012px]" />
    </div>
  );
}

function Widget4() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center leading-[0] px-6 py-4 relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium relative shrink-0 text-[#152637] text-[17px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
              Pagination Activity
            </p>
          </div>
          <Chart1 />
          <div
            className="font-['Figtree:Regular',_sans-serif] font-normal min-w-full relative shrink-0 text-[#f56200] text-[13px] text-center tracking-[0.2px]"
            style={{ width: "min-content" }}
          >
            <p className="block leading-none">View full report</p>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Frame20() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow h-[120px] items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#656d78] text-[11px] text-center text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          Desktop
        </p>
      </div>
      <div
        className="bg-center bg-cover bg-no-repeat h-10 shrink-0 w-[53px]"
        data-name="Screenshot 2025-07-07 at 4.36.31 PM 1"
        style={{ backgroundImage: `url('${imgScreenshot20250707At43631Pm1}')` }}
      />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-[-2px] left-[-1.667%] right-[-1.667%] top-[-2px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 124 4"
          >
            <path
              d="M2 2H122"
              id="Line 8"
              stroke="var(--stroke-0, #FF7416)"
              strokeLinecap="round"
              strokeWidth="4"
            />
          </svg>
        </div>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#656d78] text-[11px] text-center text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          26 Sessions
        </p>
      </div>
    </div>
  );
}

function Frame21() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow h-[120px] items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <div
        className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#656d78] text-[11px] text-center tracking-[0.2px]"
        style={{ width: "min-content" }}
      >
        <p className="block leading-none">Tablet</p>
      </div>
      <div
        className="bg-center bg-cover bg-no-repeat h-[42px] shrink-0 w-[38px]"
        data-name="Screenshot 2025-07-07 at 4.36.40 PM 1"
        style={{ backgroundImage: `url('${imgScreenshot20250707At43640Pm1}')` }}
      />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-[-2px] left-[-1.667%] right-[-1.667%] top-[-2px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 124 4"
          >
            <path
              d="M2 2H122"
              id="Line 9"
              stroke="var(--stroke-0, #E6E9ED)"
              strokeLinecap="round"
              strokeWidth="4"
            />
          </svg>
        </div>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#656d78] text-[11px] text-center text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          0 Sessions
        </p>
      </div>
    </div>
  );
}

function Frame22() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-col grow h-[120px] items-center justify-between min-h-px min-w-px p-0 relative shrink-0">
      <div
        className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#656d78] text-[11px] text-center tracking-[0.2px]"
        style={{ width: "min-content" }}
      >
        <p className="block leading-none">Phone</p>
      </div>
      <div
        className="bg-center bg-cover bg-no-repeat h-11 shrink-0 w-8"
        data-name="Screenshot 2025-07-07 at 4.37.02 PM 1"
        style={{ backgroundImage: `url('${imgScreenshot20250707At43702Pm1}')` }}
      />
      <div className="h-0 relative shrink-0 w-full">
        <div className="absolute bottom-[-2px] left-[-1.667%] right-[-1.667%] top-[-2px]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 124 4"
          >
            <path
              d="M2 2H122"
              id="Line 9"
              stroke="var(--stroke-0, #E6E9ED)"
              strokeLinecap="round"
              strokeWidth="4"
            />
          </svg>
        </div>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#656d78] text-[11px] text-center text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          0 Sessions
        </p>
      </div>
    </div>
  );
}

function Frame23() {
  return (
    <div className="box-border content-stretch flex flex-row gap-6 items-center justify-start p-0 relative shrink-0 w-full">
      <Frame20 />
      <Frame21 />
      <Frame22 />
    </div>
  );
}

function Widget5() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-[15px] items-start justify-center px-6 py-4 relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#152637] text-[17px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
              Top Keywords By Clicks
            </p>
          </div>
          <Frame23 />
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Widget6() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center px-6 py-4 relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#152637] text-[17px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
              Popular Searches
            </p>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Widget7() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center px-6 py-4 relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#152637] text-[17px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
              Live Stream
            </p>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Column3() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-4 items-start justify-center p-0 relative rounded-2xl shrink-0 w-full"
      data-name="column-3"
    >
      <Widget7 />
    </div>
  );
}

function Column1() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col gap-4 grow h-[1987px] items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="column-1"
    >
      <Widget />
      <Widget1 />
      <Widget2 />
      <Widget3 />
      <Widget4 />
      <Widget5 />
      <Widget6 />
      <Column3 />
    </div>
  );
}

function Group12() {
  return (
    <div className="relative shrink-0 size-4">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Group 12">
          <circle
            cx="8"
            cy="8"
            fill="var(--fill-0, #119FF7)"
            id="Ellipse 45"
            r="8"
          />
          <g id="icon / navigation / filter">
            <path
              d={svgPaths.p186bc780}
              fill="var(--fill-0, white)"
              id="Vector"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group14() {
  return (
    <div className="relative shrink-0 size-4">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Group 14">
          <circle
            cx="8"
            cy="8"
            fill="var(--fill-0, #00C622)"
            id="Ellipse 47"
            r="8"
          />
          <g id="icon / navigation / reload">
            <path
              clipRule="evenodd"
              d={svgPaths.p34086a70}
              fill="var(--fill-0, white)"
              fillRule="evenodd"
              id="Vector"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group13() {
  return (
    <div className="relative shrink-0 size-4">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Group 13">
          <circle
            cx="8"
            cy="8"
            fill="var(--fill-0, #FFA700)"
            id="Ellipse 46"
            r="8"
          />
          <g id="icon / navigation / minus">
            <path
              clipRule="evenodd"
              d={svgPaths.p4867740}
              fill="var(--fill-0, white)"
              fillRule="evenodd"
              id="Vector"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Group11() {
  return (
    <div className="relative shrink-0 size-4">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g id="Group 11">
          <circle
            cx="8"
            cy="8"
            fill="var(--fill-0, #F50000)"
            id="Ellipse 44"
            r="8"
          />
          <g id="icon / navigation / cross">
            <path
              clipRule="evenodd"
              d={svgPaths.p1605d900}
              fill="var(--fill-0, white)"
              fillRule="evenodd"
              id="Vector"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame34() {
  return (
    <div className="box-border content-stretch flex flex-row gap-1 items-center justify-start p-0 relative shrink-0">
      <Group12 />
      <Group14 />
      <Group13 />
      <Group11 />
    </div>
  );
}

function Frame35() {
  return (
    <div className="box-border content-stretch flex flex-row items-center justify-between p-0 relative shrink-0 w-full">
      <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#152637] text-[17px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          Top Keywords By Clicks
        </p>
      </div>
      <Frame34 />
    </div>
  );
}

function Frame31() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col items-center justify-center ml-[53px] mt-[52px] p-0 relative text-center tracking-[0.2px]">
      <div className="font-['Manrope:SemiBold',_sans-serif] font-semibold relative shrink-0 text-[#000000] text-[32px] w-[38px]">
        <p className="adjustLetterSpacing block leading-[32px]">23</p>
      </div>
      <div
        className="font-['Figtree:Regular',_sans-serif] font-normal min-w-full relative shrink-0 text-[#656d78] text-[11px]"
        style={{ width: "min-content" }}
      >
        <p className="block leading-none">clicks</p>
      </div>
    </div>
  );
}

function Chart2() {
  return (
    <div
      className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
      data-name="Chart"
    >
      <div
        className="[grid-area:1_/_1] h-[133.7px] ml-0 mt-[10.301px] relative w-[72.215px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 73 134"
        >
          <path
            d={svgPaths.p29a6c600}
            fill="var(--fill-0, black)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[72px] ml-[34.615px] mt-0 relative w-[109.385px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 110 72"
        >
          <path
            d={svgPaths.pdc5cf80}
            fill="var(--fill-0, #E8F3FD)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[86.059px] ml-[26.452px] mt-[61.541px] relative w-[121.148px]"
        data-name="Subtract"
      >
        <div className="absolute bottom-[-12.085%] left-[-6.208%] right-[-5.943%] top-[-4.768%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 137 102"
          >
            <g filter="url(#filter0_d_1_985)" id="Subtract">
              <mask
                fill="black"
                height="88"
                id="path-1-outside-1_1_985"
                maskUnits="userSpaceOnUse"
                width="124"
                x="6"
                y="4"
              >
                <rect fill="white" height="88" width="124" x="6" y="4" />
                <path d={svgPaths.p1291b280} />
              </mask>
              <path d={svgPaths.p1291b280} fill="var(--fill-0, #119FF7)" />
              <path
                d={svgPaths.p3f758e00}
                fill="var(--stroke-0, #119FF7)"
                mask="url(#path-1-outside-1_1_985)"
              />
            </g>
            <defs>
              <filter
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
                height="100.562"
                id="filter0_d_1_985"
                width="135.868"
                x="0.479541"
                y="0.897036"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                  in="SourceAlpha"
                  result="hardAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                />
                <feOffset dy="3.2" />
                <feGaussianBlur stdDeviation="3.2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                />
                <feBlend
                  in2="BackgroundImageFix"
                  mode="normal"
                  result="effect1_dropShadow_1_985"
                />
                <feBlend
                  in="SourceGraphic"
                  in2="effect1_dropShadow_1_985"
                  mode="normal"
                  result="shape"
                />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <Frame31 />
    </div>
  );
}

function Frame32() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #119FF7)"
            id="Ellipse 7"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal h-2.5 leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left tracking-[0.2px] w-10">
        <p className="adjustLetterSpacing block leading-none">1157</p>
      </div>
    </div>
  );
}

function Frame33() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #E8F3FD)"
            id="Ellipse 9"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          safety switch
        </p>
      </div>
    </div>
  );
}

function Frame36() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, black)"
            id="Ellipse 8"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          copper cable
        </p>
      </div>
    </div>
  );
}

function Frame37() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0">
      <Frame32 />
      <Frame33 />
      <Frame36 />
    </div>
  );
}

function Frame38() {
  return (
    <div className="box-border content-stretch flex flex-row gap-6 items-center justify-center p-0 relative shrink-0 w-full">
      <Chart2 />
      <Frame37 />
    </div>
  );
}

function Widget8() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center px-6 py-4 relative w-full">
          <Frame35 />
          <Frame38 />
          <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#f56200] text-[13px] text-center tracking-[0.2px] w-full">
            <p className="block leading-none">View full report</p>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function IconTechnologyOneWebsite() {
  return (
    <div
      className="relative shrink-0 size-5"
      data-name="icon / technology / one-website"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="icon / technology / one-website">
          <path
            clipRule="evenodd"
            d={svgPaths.p28ce0500}
            fill="var(--fill-0, #00C622)"
            fillRule="evenodd"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Number() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-0 relative shrink-0"
      data-name="number"
    >
      <IconTechnologyOneWebsite />
      <div className="font-['Figtree:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#656d78] text-[20px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          3
        </p>
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div
      className="basis-0 grow min-h-px min-w-px relative rounded-lg shrink-0"
      data-name="card-1"
    >
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-lg" />
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-1 items-center justify-start px-4 py-2 relative w-full">
          <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#152637] text-[11px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-none whitespace-pre">
              Banners
            </p>
          </div>
          <Number />
        </div>
      </div>
    </div>
  );
}

function IconBasicTags() {
  return (
    <div className="relative shrink-0 size-5" data-name="icon / basic / tags">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="icon / basic / tags">
          <g id="Vector">
            <path
              clipRule="evenodd"
              d={svgPaths.p22ba5f00}
              fill="var(--fill-0, #F50000)"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.pba09100}
              fill="var(--fill-0, #F50000)"
              fillRule="evenodd"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Number1() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-0 relative shrink-0"
      data-name="number"
    >
      <IconBasicTags />
      <div className="font-['Figtree:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#656d78] text-[20px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          2
        </p>
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div
      className="basis-0 grow min-h-px min-w-px relative rounded-lg shrink-0"
      data-name="card-2"
    >
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-lg" />
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-1 items-center justify-start px-4 py-2 relative w-full">
          <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#152637] text-[11px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-none whitespace-pre">
              Campaigns
            </p>
          </div>
          <Number1 />
        </div>
      </div>
    </div>
  );
}

function IconBasicStarEmpty() {
  return (
    <div
      className="relative shrink-0 size-5"
      data-name="icon / basic / star-empty"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="icon / basic / star-empty">
          <path
            clipRule="evenodd"
            d={svgPaths.p1e798d80}
            fill="var(--fill-0, #FFA700)"
            fillRule="evenodd"
            id="Vector"
          />
        </g>
      </svg>
    </div>
  );
}

function Number2() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-center justify-center p-0 relative shrink-0"
      data-name="number"
    >
      <IconBasicStarEmpty />
      <div className="font-['Figtree:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[#656d78] text-[20px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          0
        </p>
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div
      className="basis-0 grow min-h-px min-w-px relative rounded-lg shrink-0"
      data-name="card-3"
    >
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-lg" />
      <div className="flex flex-col items-center relative size-full">
        <div className="box-border content-stretch flex flex-col gap-1 items-center justify-start px-4 py-2 relative w-full">
          <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#152637] text-[11px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-none whitespace-pre">
              Sorting Rules
            </p>
          </div>
          <Number2 />
        </div>
      </div>
    </div>
  );
}

function HeaderCards() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-start justify-center p-0 relative shrink-0 w-full"
      data-name="header-cards"
    >
      <Card1 />
      <Card2 />
      <Card3 />
    </div>
  );
}

function Frame14() {
  return (
    <div className="relative shrink-0 w-full">
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row font-['Figtree:SemiBold',_sans-serif] font-semibold items-start justify-between leading-[0] px-4 py-0 relative text-[#000000] text-[14px] text-left text-nowrap tracking-[0.2px] w-full">
          <div className="relative shrink-0">
            <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
              Section
            </p>
          </div>
          <div className="relative shrink-0">
            <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
              Count
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame15() {
  return (
    <div className="bg-[#ff7416] box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-2.5 py-0 relative rounded shrink-0 w-[34px]">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#ffffff] text-[14px] text-nowrap text-right tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[1.4] whitespace-pre">
          26
        </p>
      </div>
    </div>
  );
}

function TableRow() {
  return (
    <div
      className="bg-[#ffffff] relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row items-start justify-between px-4 py-3 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">Synonyms</p>
          </div>
          <Frame15 />
        </div>
      </div>
    </div>
  );
}

function Frame39() {
  return (
    <div className="bg-[#ff7416] box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-2.5 py-0 relative rounded shrink-0 w-[34px]">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#ffffff] text-[14px] text-nowrap text-right tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[1.4] whitespace-pre">
          13
        </p>
      </div>
    </div>
  );
}

function TableRow1() {
  return (
    <div
      className="bg-[#fff5eb] relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row items-start justify-between px-4 py-3 relative w-full">
          <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px] w-[175px]">
            <p className="adjustLetterSpacing block leading-[1.4]">{`Global Boost & Bury Rules`}</p>
          </div>
          <Frame39 />
        </div>
      </div>
    </div>
  );
}

function Frame40() {
  return (
    <div className="bg-[#ff7416] box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-2.5 py-0 relative rounded shrink-0 w-[34px]">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#ffffff] text-[14px] text-center text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[1.4] whitespace-pre">
          12
        </p>
      </div>
    </div>
  );
}

function TableRow2() {
  return (
    <div
      className="bg-[#ffffff] relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-start justify-start px-4 py-3 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">Fields</p>
          </div>
          <Frame40 />
        </div>
      </div>
    </div>
  );
}

function Frame41() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-2.5 py-0 relative rounded shrink-0 w-[34px]">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[14px] text-center tracking-[0.2px] w-full">
        <p className="block leading-[1.4]">8</p>
      </div>
    </div>
  );
}

function TableRow3() {
  return (
    <div
      className="bg-[#ffffff] relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-start justify-start px-4 py-3 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">Facet</p>
          </div>
          <Frame41 />
        </div>
      </div>
    </div>
  );
}

function Frame42() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-2.5 py-0 relative rounded shrink-0 w-[34px]">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[14px] text-center tracking-[0.2px] w-full">
        <p className="block leading-[1.4]">1</p>
      </div>
    </div>
  );
}

function TableRow4() {
  return (
    <div
      className="bg-[#ffffff] relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-start justify-start px-4 py-3 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">Redirect Rules</p>
          </div>
          <Frame42 />
        </div>
      </div>
    </div>
  );
}

function Frame43() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-2.5 py-0 relative rounded shrink-0 w-[34px]">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[14px] text-center tracking-[0.2px] w-full">
        <p className="block leading-[1.4]">1</p>
      </div>
    </div>
  );
}

function TableRow5() {
  return (
    <div
      className="bg-[#ffffff] relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-start justify-start px-4 py-3 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">Global Visibility Rules</p>
          </div>
          <Frame43 />
        </div>
      </div>
    </div>
  );
}

function Frame44() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-2.5 py-0 relative rounded shrink-0 w-[34px]">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[14px] text-center tracking-[0.2px] w-full">
        <p className="block leading-[1.4]">1</p>
      </div>
    </div>
  );
}

function TableRow6() {
  return (
    <div
      className="bg-[#ffffff] relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row items-start justify-between px-4 py-3 relative w-full">
          <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px] w-[186px]">
            <p className="adjustLetterSpacing block leading-[1.4]">
              Conditional Visibility Rules
            </p>
          </div>
          <Frame44 />
        </div>
      </div>
    </div>
  );
}

function Frame45() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-2.5 py-0 relative rounded shrink-0 w-[34px]">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[14px] text-center tracking-[0.2px] w-full">
        <p className="block leading-[1.4]">0</p>
      </div>
    </div>
  );
}

function TableRow7() {
  return (
    <div
      className="bg-[#ffffff] relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-start justify-start px-4 py-3 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">Landing Pages</p>
          </div>
          <Frame45 />
        </div>
      </div>
    </div>
  );
}

function Frame46() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2.5 items-center justify-center px-2.5 py-0 relative rounded shrink-0 w-[34px]">
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[14px] text-center tracking-[0.2px] w-full">
        <p className="block leading-[1.4]">0</p>
      </div>
    </div>
  );
}

function TableRow8() {
  return (
    <div
      className="bg-[#ffffff] relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-start justify-start px-4 py-3 relative w-full">
          <div className="basis-0 font-['Figtree:Regular',_sans-serif] font-normal grow leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[14px] text-left tracking-[0.2px]">
            <p className="block leading-[1.4]">Visitor Targets</p>
          </div>
          <Frame46 />
        </div>
      </div>
    </div>
  );
}

function TableContent() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0 w-full"
      data-name="table-content"
    >
      <TableRow />
      <TableRow1 />
      <TableRow2 />
      <TableRow3 />
      <TableRow4 />
      <TableRow5 />
      <TableRow6 />
      <TableRow7 />
      <TableRow8 />
    </div>
  );
}

function Frame47() {
  return (
    <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#353b48] text-[17px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          Workbench Summary
        </p>
      </div>
      <HeaderCards />
      <Frame14 />
      <TableContent />
    </div>
  );
}

function Widget9() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-center justify-center px-6 py-4 relative w-full">
          <Frame47 />
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Group10() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[25px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 25 25"
        >
          <circle
            cx="12.5"
            cy="12.5"
            fill="var(--fill-0, #FEE5E5)"
            id="Ellipse 15"
            r="12.5"
          />
        </svg>
      </div>
      <div className="[grid-area:1_/_1] font-['Figtree:Regular',_sans-serif] font-normal ml-1 mt-[7px] relative text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          DM
        </p>
      </div>
    </div>
  );
}

function Frame18() {
  return (
    <div className="box-border content-stretch flex flex-col font-['Figtree:Regular',_sans-serif] font-normal items-start justify-start leading-[0] p-0 relative shrink-0 text-left text-nowrap tracking-[0.2px]">
      <div className="relative shrink-0 text-[#353b48] text-[14px]">
        <p className="adjustLetterSpacing block leading-[1.4] text-nowrap whitespace-pre">
          Deveshi Modi
        </p>
      </div>
      <div className="relative shrink-0 text-[#aab2bd] text-[11px]">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 7, 11:16 am
        </p>
      </div>
    </div>
  );
}

function Frame19() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row gap-4 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Group10 />
      <Frame18 />
    </div>
  );
}

function IconBasicLocal() {
  return (
    <div
      className="relative shrink-0 size-3.5"
      data-name="icon / basic / local"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="icon / basic / local">
          <g id="Vector">
            <path d={svgPaths.p3b4acd80} fill="var(--fill-0, #AAB2BD)" />
            <path
              clipRule="evenodd"
              d={svgPaths.p2fd6f600}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p38cbc100}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame17() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[5px] items-center justify-start p-0 relative shrink-0">
      <IconBasicLocal />
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          123.456.789.100
        </p>
      </div>
    </div>
  );
}

function TableRow9() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row gap-2.5 items-center justify-start px-0 py-3 relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <Frame19 />
      <Frame17 />
    </div>
  );
}

function Group18() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[25px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 25 25"
        >
          <circle
            cx="12.5"
            cy="12.5"
            fill="var(--fill-0, #FFF5EB)"
            id="Ellipse 15"
            r="12.5"
          />
        </svg>
      </div>
      <div className="[grid-area:1_/_1] font-['Figtree:Regular',_sans-serif] font-normal ml-1 mt-[7px] relative text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          DM
        </p>
      </div>
    </div>
  );
}

function Frame48() {
  return (
    <div className="box-border content-stretch flex flex-col font-['Figtree:Regular',_sans-serif] font-normal items-start justify-start leading-[0] p-0 relative shrink-0 text-left text-nowrap tracking-[0.2px]">
      <div className="relative shrink-0 text-[#353b48] text-[14px]">
        <p className="adjustLetterSpacing block leading-[1.4] text-nowrap whitespace-pre">
          Deveshi Modi
        </p>
      </div>
      <div className="relative shrink-0 text-[#aab2bd] text-[11px]">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 7, 11:16 am
        </p>
      </div>
    </div>
  );
}

function Frame49() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row gap-4 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Group18 />
      <Frame48 />
    </div>
  );
}

function IconBasicLocal1() {
  return (
    <div
      className="relative shrink-0 size-3.5"
      data-name="icon / basic / local"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="icon / basic / local">
          <g id="Vector">
            <path d={svgPaths.p3b4acd80} fill="var(--fill-0, #AAB2BD)" />
            <path
              clipRule="evenodd"
              d={svgPaths.p2fd6f600}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p38cbc100}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame51() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[5px] items-center justify-start p-0 relative shrink-0">
      <IconBasicLocal1 />
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          123.456.789.100
        </p>
      </div>
    </div>
  );
}

function TableRow10() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row gap-2.5 items-center justify-start px-0 py-3 relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <Frame49 />
      <Frame51 />
    </div>
  );
}

function Group19() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[25px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 25 25"
        >
          <circle
            cx="12.5"
            cy="12.5"
            fill="var(--fill-0, #E5F9E8)"
            id="Ellipse 15"
            r="12.5"
          />
        </svg>
      </div>
      <div className="[grid-area:1_/_1] font-['Figtree:Regular',_sans-serif] font-normal ml-1 mt-[7px] relative text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          DM
        </p>
      </div>
    </div>
  );
}

function Frame52() {
  return (
    <div className="box-border content-stretch flex flex-col font-['Figtree:Regular',_sans-serif] font-normal items-start justify-start leading-[0] p-0 relative shrink-0 text-left text-nowrap tracking-[0.2px]">
      <div className="relative shrink-0 text-[#353b48] text-[14px]">
        <p className="adjustLetterSpacing block leading-[1.4] text-nowrap whitespace-pre">
          Deveshi Modi
        </p>
      </div>
      <div className="relative shrink-0 text-[#aab2bd] text-[11px]">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 7, 11:16 am
        </p>
      </div>
    </div>
  );
}

function Frame53() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row gap-4 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Group19 />
      <Frame52 />
    </div>
  );
}

function IconBasicLocal2() {
  return (
    <div
      className="relative shrink-0 size-3.5"
      data-name="icon / basic / local"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="icon / basic / local">
          <g id="Vector">
            <path d={svgPaths.p3b4acd80} fill="var(--fill-0, #AAB2BD)" />
            <path
              clipRule="evenodd"
              d={svgPaths.p2fd6f600}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p38cbc100}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame55() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[5px] items-center justify-start p-0 relative shrink-0">
      <IconBasicLocal2 />
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          123.456.789.100
        </p>
      </div>
    </div>
  );
}

function TableRow11() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row gap-2.5 items-center justify-start px-0 py-3 relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <Frame53 />
      <Frame55 />
    </div>
  );
}

function Group20() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[25px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 25 25"
        >
          <circle
            cx="12.5"
            cy="12.5"
            fill="var(--fill-0, #E8F3FD)"
            id="Ellipse 15"
            r="12.5"
          />
        </svg>
      </div>
      <div className="[grid-area:1_/_1] font-['Figtree:Regular',_sans-serif] font-normal ml-1 mt-[7px] relative text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          DM
        </p>
      </div>
    </div>
  );
}

function Frame56() {
  return (
    <div className="box-border content-stretch flex flex-col font-['Figtree:Regular',_sans-serif] font-normal items-start justify-start leading-[0] p-0 relative shrink-0 text-left text-nowrap tracking-[0.2px]">
      <div className="relative shrink-0 text-[#353b48] text-[14px]">
        <p className="adjustLetterSpacing block leading-[1.4] text-nowrap whitespace-pre">
          Deveshi Modi
        </p>
      </div>
      <div className="relative shrink-0 text-[#aab2bd] text-[11px]">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 7, 11:16 am
        </p>
      </div>
    </div>
  );
}

function Frame57() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row gap-4 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Group20 />
      <Frame56 />
    </div>
  );
}

function IconBasicLocal3() {
  return (
    <div
      className="relative shrink-0 size-3.5"
      data-name="icon / basic / local"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="icon / basic / local">
          <g id="Vector">
            <path d={svgPaths.p3b4acd80} fill="var(--fill-0, #AAB2BD)" />
            <path
              clipRule="evenodd"
              d={svgPaths.p2fd6f600}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p38cbc100}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame58() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[5px] items-center justify-start p-0 relative shrink-0">
      <IconBasicLocal3 />
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          123.456.789.100
        </p>
      </div>
    </div>
  );
}

function TableRow12() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row gap-2.5 items-center justify-start px-0 py-3 relative shrink-0 w-full"
      data-name="table-row"
    >
      <div className="absolute border-[#e6e9ed] border-[0px_0px_1px] border-solid inset-0 pointer-events-none" />
      <Frame57 />
      <Frame58 />
    </div>
  );
}

function Group24() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0">
      <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[25px]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 25 25"
        >
          <circle
            cx="12.5"
            cy="12.5"
            fill="var(--fill-0, #FEE5E5)"
            id="Ellipse 15"
            r="12.5"
          />
        </svg>
      </div>
      <div className="[grid-area:1_/_1] font-['Figtree:Regular',_sans-serif] font-normal ml-1 mt-[7px] relative text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          DM
        </p>
      </div>
    </div>
  );
}

function Frame68() {
  return (
    <div className="box-border content-stretch flex flex-col font-['Figtree:Regular',_sans-serif] font-normal items-start justify-start leading-[0] p-0 relative shrink-0 text-left text-nowrap tracking-[0.2px]">
      <div className="relative shrink-0 text-[#353b48] text-[14px]">
        <p className="adjustLetterSpacing block leading-[1.4] text-nowrap whitespace-pre">
          Deveshi Modi
        </p>
      </div>
      <div className="relative shrink-0 text-[#aab2bd] text-[11px]">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 7, 11:16 am
        </p>
      </div>
    </div>
  );
}

function Frame69() {
  return (
    <div className="basis-0 box-border content-stretch flex flex-row gap-4 grow items-center justify-start min-h-px min-w-px p-0 relative shrink-0">
      <Group24 />
      <Frame68 />
    </div>
  );
}

function IconBasicLocal7() {
  return (
    <div
      className="relative shrink-0 size-3.5"
      data-name="icon / basic / local"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 14 14"
      >
        <g id="icon / basic / local">
          <g id="Vector">
            <path d={svgPaths.p3b4acd80} fill="var(--fill-0, #AAB2BD)" />
            <path
              clipRule="evenodd"
              d={svgPaths.p2fd6f600}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
            <path
              clipRule="evenodd"
              d={svgPaths.p38cbc100}
              fill="var(--fill-0, #AAB2BD)"
              fillRule="evenodd"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame70() {
  return (
    <div className="box-border content-stretch flex flex-row gap-[5px] items-center justify-start p-0 relative shrink-0">
      <IconBasicLocal7 />
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          123.456.789.100
        </p>
      </div>
    </div>
  );
}

function TableRow16() {
  return (
    <div
      className="bg-[#ffffff] box-border content-stretch flex flex-row gap-2.5 items-center justify-start px-0 py-3 relative shrink-0 w-full"
      data-name="table-row"
    >
      <Frame69 />
      <Frame70 />
    </div>
  );
}

function TableContent1() {
  return (
    <div
      className="box-border content-stretch flex flex-col items-start justify-start p-0 relative shrink-0 w-full"
      data-name="table-content"
    >
      <TableRow9 />
      <TableRow10 />
      <TableRow11 />
      <TableRow12 />
      <TableRow11 />
      <TableRow10 />
      <TableRow12 />
      <TableRow16 />
    </div>
  );
}

function Frame71() {
  return (
    <div className="box-border content-stretch flex flex-col gap-4 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#353b48] text-[17px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
          Login Activity
        </p>
      </div>
      <TableContent1 />
    </div>
  );
}

function Widget10() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col items-center justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-center justify-center px-6 py-4 relative w-full">
          <Frame71 />
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Frame72() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-row font-['Manrope:SemiBold',_sans-serif] font-semibold items-center justify-start ml-[50.667px] mt-[59.4px] p-0 relative text-[#000000] text-center text-nowrap tracking-[0.2px]">
      <div className="relative shrink-0 text-[32px]">
        <p className="adjustLetterSpacing block leading-[32px] text-nowrap whitespace-pre">
          53
        </p>
      </div>
      <div className="relative shrink-0 text-[16px]">
        <p className="adjustLetterSpacing block leading-[32px] text-nowrap whitespace-pre">
          %
        </p>
      </div>
    </div>
  );
}

function Chart3() {
  return (
    <div
      className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0"
      data-name="Chart"
    >
      <div
        className="[grid-area:1_/_1] h-[35.231px] ml-[21.088px] mt-[112.37px] relative w-[92.916px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 93 36"
        >
          <path
            d={svgPaths.p2c6e0500}
            fill="var(--fill-0, black)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[36.249px] ml-[9.209px] mt-[13.901px] relative w-[35.984px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 36 37"
        >
          <path
            d={svgPaths.p22726180}
            fill="var(--fill-0, #E8F3FD)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[30.866px] ml-0 mt-[67.773px] relative w-[22.721px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 23 31"
        >
          <path
            d={svgPaths.p35a7c680}
            fill="var(--fill-0, #E5F9E8)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[36.419px] ml-[3.51px] mt-[91.642px] relative w-[32.876px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 33 37"
        >
          <path
            d={svgPaths.p31e2d000}
            fill="var(--fill-0, #00C622)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[33.369px] ml-[0.387px] mt-[36.849px] relative w-[27.781px]"
        data-name="Subtract"
      >
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 28 34"
        >
          <path
            d={svgPaths.p3b090600}
            fill="var(--fill-0, #119FF7)"
            id="Subtract"
          />
        </svg>
      </div>
      <div
        className="[grid-area:1_/_1] h-[137.48px] ml-[28.568px] mt-0 relative w-[119.032px]"
        data-name="Subtract"
      >
        <div className="absolute bottom-[-7.793%] left-[-6.313%] right-[-6.049%] top-[-2.91%]">
          <svg
            className="block size-full"
            fill="none"
            preserveAspectRatio="none"
            viewBox="0 0 135 153"
          >
            <g filter="url(#filter0_d_1_834)" id="Subtract">
              <mask
                fill="black"
                height="140"
                id="path-1-outside-1_1_834"
                maskUnits="userSpaceOnUse"
                width="122"
                x="6"
                y="2.99956"
              >
                <rect fill="white" height="140" width="122" x="6" y="2.99956" />
                <path d={svgPaths.p101167c0} />
              </mask>
              <path d={svgPaths.p101167c0} fill="var(--fill-0, #FF7416)" />
              <path
                d={svgPaths.p9a78800}
                fill="var(--stroke-0, #FF7416)"
                mask="url(#path-1-outside-1_1_834)"
              />
            </g>
            <defs>
              <filter
                colorInterpolationFilters="sRGB"
                filterUnits="userSpaceOnUse"
                height="152.194"
                id="filter0_d_1_834"
                width="133.746"
                x="0.485578"
                y="-0.000443339"
              >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                  in="SourceAlpha"
                  result="hardAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                />
                <feOffset dy="3.2" />
                <feGaussianBlur stdDeviation="3.2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                />
                <feBlend
                  in2="BackgroundImageFix"
                  mode="normal"
                  result="effect1_dropShadow_1_834"
                />
                <feBlend
                  in="SourceGraphic"
                  in2="effect1_dropShadow_1_834"
                  mode="normal"
                  result="shape"
                />
              </filter>
            </defs>
          </svg>
        </div>
      </div>
      <Frame72 />
    </div>
  );
}

function Frame73() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #FF7416)"
            id="Ellipse 7"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal h-2.5 leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left tracking-[0.2px] w-10">
        <p className="adjustLetterSpacing block leading-none">Black</p>
      </div>
    </div>
  );
}

function Frame74() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, black)"
            id="Ellipse 8"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          3M
        </p>
      </div>
    </div>
  );
}

function Frame75() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #00C622)"
            id="Ellipse 9"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          Thin Wall
        </p>
      </div>
    </div>
  );
}

function Frame76() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #E5F9E8)"
            id="Ellipse 7"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal h-2.5 leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left tracking-[0.2px] w-10">
        <p className="adjustLetterSpacing block leading-none">Duplex</p>
      </div>
    </div>
  );
}

function Frame77() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #119FF7)"
            id="Ellipse 8"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          Black/White
        </p>
      </div>
    </div>
  );
}

function Frame78() {
  return (
    <div className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full">
      <div className="relative shrink-0 size-2.5">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 10 10"
        >
          <circle
            cx="5"
            cy="5"
            fill="var(--fill-0, #E8F3FD)"
            id="Ellipse 9"
            r="5"
          />
        </svg>
      </div>
      <div className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] relative shrink-0 text-[#000000] text-[11px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          GE Industrial
        </p>
      </div>
    </div>
  );
}

function Frame79() {
  return (
    <div className="box-border content-stretch flex flex-col gap-2 items-start justify-start p-0 relative shrink-0">
      <Frame73 />
      <Frame74 />
      <Frame75 />
      <Frame76 />
      <Frame77 />
      <Frame78 />
    </div>
  );
}

function Frame80() {
  return (
    <div className="box-border content-stretch flex flex-row gap-6 items-center justify-center p-0 relative shrink-0 w-full">
      <Chart3 />
      <Frame79 />
    </div>
  );
}

function Widget11() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center px-6 py-4 relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#152637] text-[17px] text-left text-nowrap tracking-[0.2px]">
            <p className="adjustLetterSpacing block leading-[normal] whitespace-pre">
              Top Facets
            </p>
          </div>
          <Frame80 />
          <div
            className="font-['Figtree:Regular',_sans-serif] font-normal leading-[0] min-w-full relative shrink-0 text-[#f56200] text-[13px] text-center tracking-[0.2px]"
            style={{ width: "min-content" }}
          >
            <p className="block leading-none">View full report</p>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Group27() {
  return (
    <div className="[grid-area:1_/_1] h-[189px] ml-[35.254px] mt-[0.4px] relative w-[372.745px]">
      <div className="absolute bottom-0 left-[-0.403%] right-[-0.402%] top-[-0.794%]">
        <svg
          className="block size-full"
          fill="none"
          preserveAspectRatio="none"
          viewBox="0 0 377 191"
        >
          <g id="Group 3">
            <line
              id="Line 1"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="2.5"
              x2="2.5"
              y1="2"
              y2="184"
            />
            <line
              id="Line 2"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="65.0437"
              x2="65.0437"
              y1="2"
              y2="184"
            />
            <line
              id="Line 3"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="126.193"
              x2="126.193"
              y1="2"
              y2="184"
            />
            <line
              id="Line 4"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="188.734"
              x2="188.734"
              y1="2"
              y2="184"
            />
            <line
              id="Line 5"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="251.476"
              x2="251.476"
              y1="2"
              y2="184"
            />
            <line
              id="Line 6"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="312.625"
              x2="312.625"
              y1="2"
              y2="184"
            />
            <line
              id="Line 7"
              stroke="var(--stroke-0, #E6E9ED)"
              x1="375.169"
              x2="375.169"
              y1="2"
              y2="184"
            />
            <g id="Group 5">
              <path
                d={svgPaths.p2e865a80}
                id="Vector 2"
                stroke="var(--stroke-0, #FF7416)"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
              />
              <path
                d={svgPaths.p1ff15b00}
                fill="url(#paint0_linear_1_819)"
                id="Vector 3"
              />
            </g>
            <g id="Group 2">
              <ellipse
                cx="219.145"
                cy="87.5996"
                fill="var(--fill-0, #FF7416)"
                id="Ellipse 11"
                rx="6.21067"
                ry="6"
              />
              <ellipse
                cx="219.067"
                cy="87.5996"
                fill="var(--fill-0, white)"
                id="Ellipse 10"
                rx="4.14045"
                ry="4"
              />
            </g>
          </g>
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="paint0_linear_1_819"
              x1="188.373"
              x2="188.373"
              y1="2"
              y2="191"
            >
              <stop stopColor="#FF7416" stopOpacity="0.3" />
              <stop offset="1" stopColor="#FF7416" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

function Frame81() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-col font-['Figtree:Regular',_sans-serif] font-normal gap-[46px] items-start justify-start leading-[0] ml-0 mt-0 p-0 relative text-[#aab2bd] text-[11px] text-center tracking-[0.2px] w-[23.401px]">
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">40</p>
      </div>
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">30</p>
      </div>
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">20</p>
      </div>
      <div className="relative shrink-0 w-full">
        <p className="block leading-none">10</p>
      </div>
    </div>
  );
}

function Frame82() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex flex-row font-['Figtree:Regular',_sans-serif] font-normal items-start justify-between leading-[0] ml-[35.254px] mt-[198.4px] p-0 relative text-[#aab2bd] text-[11px] text-center text-nowrap tracking-[0.2px] w-[369.402px]">
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          June 28
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 1
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 4
        </p>
      </div>
      <div className="relative shrink-0">
        <p className="adjustLetterSpacing block leading-none text-nowrap whitespace-pre">
          July 7
        </p>
      </div>
    </div>
  );
}

function Group28() {
  return (
    <div className="[grid-area:1_/_1] grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] ml-[200.576px] mt-[101.4px] place-items-start relative">
      <div
        className="[grid-area:1_/_1] bg-[#ffffff] h-[41px] ml-0 mt-0 rounded-lg w-[106.976px]"
        data-name="Rounded rectangle"
      />
      <div className="[grid-area:1_/_1] font-['Figtree:SemiBold',_sans-serif] font-semibold h-[21.288px] ml-[54.357px] mt-[1.576px] relative text-[#000000] text-[20px] text-center tracking-[0.2px] translate-x-[-50%] w-[41.788px]">
        <p className="adjustLetterSpacing block leading-[normal]">26</p>
      </div>
      <div className="[grid-area:1_/_1] font-['Figtree:Regular',_sans-serif] font-normal h-[11.039px] ml-[55.133px] mt-[22.865px] relative text-[#000000] text-[11px] text-center tracking-[0.2px] translate-x-[-50%] w-[83.575px]">
        <p className="adjustLetterSpacing block leading-none">on July 3</p>
      </div>
    </div>
  );
}

function Group29() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid place-items-start relative shrink-0 w-full">
      <Group27 />
      <Frame81 />
      <Frame82 />
      <Group28 />
    </div>
  );
}

function Widget12() {
  return (
    <div
      className="bg-[#ffffff] relative rounded-2xl shrink-0 w-full"
      data-name="widget"
    >
      <div className="flex flex-col justify-center overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-col gap-6 items-start justify-center leading-[0] px-6 py-4 relative w-full">
          <div className="font-['Figtree:Medium',_sans-serif] font-medium relative shrink-0 text-[#152637] text-[17px] text-left tracking-[0.2px] w-full">
            <p className="block leading-[normal]">Searches - Daily</p>
          </div>
          <Group29 />
          <div className="font-['Figtree:Regular',_sans-serif] font-normal relative shrink-0 text-[#f56200] text-[13px] text-center tracking-[0.2px] w-full">
            <p className="block leading-none">View full report</p>
          </div>
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-2xl" />
    </div>
  );
}

function Column2() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col gap-4 grow h-[1151.6px] items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="column-2"
    >
      <Widget8 />
      <Widget9 />
      <Widget10 />
      <Widget11 />
      <Widget12 />
    </div>
  );
}

function Columns() {
  return (
    <div
      className="[flex-flow:wrap] box-border content-start flex gap-4 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="columns"
    >
      <Column1 />
      <Column2 />
    </div>
  );
}

function Footer() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2.5 items-start justify-start px-0 py-4 relative shrink-0 w-full"
      data-name="footer"
    >
      <div className="font-['Manrope:Medium',_sans-serif] font-medium leading-[0] relative shrink-0 text-[#656d78] text-[13px] text-left text-nowrap tracking-[0.2px]">
        <p className="adjustLetterSpacing block leading-none whitespace-pre">
          ©2024 Hawk Search, Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}

function Page() {
  return (
    <div
      className="bg-[#f7f7f7] box-border content-stretch flex flex-col gap-4 h-[2480px] items-center justify-start overflow-clip px-24 py-4 relative shrink-0 w-[1120px]"
      data-name="Page"
    >
      <TitleWrap />
      <Columns />
      <Footer />
    </div>
  );
}

function Ai() {
  return (
    <div className="relative shrink-0 size-5" data-name="ai">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 20 20"
      >
        <g id="ai">
          <path
            d={svgPaths.p3f796000}
            fill="var(--fill-0, #119FF7)"
            id="Vector"
          />
          <path
            d={svgPaths.p3b752b40}
            fill="var(--fill-0, #119FF7)"
            id="Vector_2"
          />
          <path
            d={svgPaths.p381a7200}
            fill="var(--fill-0, #119FF7)"
            id="Vector_3"
          />
        </g>
      </svg>
    </div>
  );
}

function Response() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col gap-12 grow items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="response"
    >
      <div
        className="flex flex-col font-['Open_Sans:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#353b48] text-[16px] text-left tracking-[0.2px] w-full"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-[1.4]">Hello! How can I help you?</p>
      </div>
    </div>
  );
}

function AiResponse() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-2 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="ai-response"
    >
      <Ai />
      <Response />
    </div>
  );
}

function ResponseWrap() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-4 items-center justify-start p-0 relative shrink-0 w-full"
      data-name="response-wrap"
    >
      <AiResponse />
    </div>
  );
}

function Question() {
  return (
    <div
      className="bg-[#f5f7fa] box-border content-stretch flex flex-col gap-2.5 items-center justify-start px-4 py-2 relative rounded-2xl shrink-0"
      data-name="question"
    >
      <div
        className="flex flex-col font-['Open_Sans:SemiBold',_sans-serif] font-semibold justify-center leading-[1.25] relative shrink-0 text-[#656d78] text-[16px] text-right tracking-[0.2px] w-full"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block mb-0">I need a laptop for video</p>
        <p className="block">{` editing under 1500 dollars`}</p>
      </div>
    </div>
  );
}

function QuestionWrap() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-2.5 items-end justify-start opacity-0 p-0 relative shrink-0 w-full"
      data-name="question-wrap"
    >
      <Question />
    </div>
  );
}

function ChatArea() {
  return (
    <div
      className="basis-0 box-border content-stretch flex flex-col gap-12 grow h-60 items-start justify-start min-h-px min-w-px p-0 relative shrink-0"
      data-name="chat-area"
    >
      <ResponseWrap />
      <QuestionWrap />
    </div>
  );
}

function ChatWrap() {
  return (
    <div
      className="h-[825px] relative rounded-lg shrink-0 w-full"
      data-name="chat-wrap"
    >
      <div className="overflow-clip relative size-full">
        <div className="box-border content-stretch flex flex-row gap-4 h-[825px] items-start justify-start px-2 py-4 relative w-full">
          <ChatArea />
        </div>
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-lg" />
    </div>
  );
}

function ConversationalSearchWrap() {
  return (
    <div
      className="box-border content-stretch flex flex-col gap-6 items-start justify-start overflow-clip p-0 relative shrink-0 w-full"
      data-name="conversational-search-wrap"
    >
      <ChatWrap />
    </div>
  );
}

function SearchInput() {
  return (
    <div
      className="basis-0 grow min-h-px min-w-px relative rounded-[80px] shrink-0"
      data-name="search-input"
    >
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-row gap-2.5 items-start justify-start px-3 py-4 relative w-full">
          <div
            className="flex flex-col font-['Open_Sans:SemiBold',_sans-serif] font-semibold justify-center leading-[0] relative shrink-0 text-[#656d78] text-[16px] text-center text-nowrap tracking-[0.2px]"
            style={{ fontVariationSettings: "'wdth' 100" }}
          >
            <p className="adjustLetterSpacing block leading-none whitespace-pre">
              Ask your question
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Send() {
  return (
    <div className="h-[20.002px] relative shrink-0 w-5" data-name="send">
      <svg
        className="block size-full"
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
  );
}

function SearchBar() {
  return (
    <div
      className="basis-0 bg-[#f5f7fa] grow min-h-px min-w-px relative rounded-[100px] shrink-0"
      data-name="search-bar"
    >
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none rounded-[100px]" />
      <div className="flex flex-row items-center relative size-full">
        <div className="box-border content-stretch flex flex-row items-center justify-start pl-2 pr-4 py-0 relative w-full">
          <SearchInput />
          <Send />
        </div>
      </div>
    </div>
  );
}

function SearchBarWrap() {
  return (
    <div
      className="box-border content-stretch flex flex-row gap-3 items-start justify-start p-0 relative shrink-0 w-full"
      data-name="search-bar-wrap"
    >
      <SearchBar />
    </div>
  );
}

function ConversationalSearch() {
  return (
    <div
      className="bg-[#ffffff] h-[920px] relative shrink-0 w-full"
      data-name="conversational-search"
    >
      <div className="relative size-full">
        <div className="box-border content-stretch flex flex-col h-[920px] items-start justify-between p-[16px] relative w-full">
          <ConversationalSearchWrap />
          <SearchBarWrap />
        </div>
      </div>
    </div>
  );
}

function Conversational() {
  return (
    <div
      className="absolute bg-[#f5f7fa] left-0 top-14 w-[315px]"
      data-name="Conversational"
    >
      <div className="box-border content-stretch flex flex-col items-start justify-start overflow-clip p-0 relative w-[315px]">
        <ConversationalSearch />
      </div>
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none" />
    </div>
  );
}

function Layer1() {
  return (
    <div
      className="absolute left-1/2 size-4 top-1/2 translate-x-[-50%] translate-y-[-50%]"
      data-name="Layer_1"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 16 16"
      >
        <g clipPath="url(#clip0_1_808)" id="Layer_1">
          <path
            d={svgPaths.p2e3735f0}
            fill="var(--fill-0, #353B48)"
            id="Vector"
          />
        </g>
        <defs>
          <clipPath id="clip0_1_808">
            <rect fill="white" height="16" width="16" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Reset() {
  return (
    <div className="overflow-clip relative shrink-0 size-5" data-name="reset">
      <Layer1 />
    </div>
  );
}

function IconClose() {
  return (
    <div className="relative shrink-0 size-8" data-name="Icon / Close">
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 32 32"
      >
        <g id="Icon / Close">
          <path
            clipRule="evenodd"
            d={svgPaths.p13e1c680}
            fill="var(--fill-0, #3C4043)"
            fillRule="evenodd"
            id="Container"
          />
        </g>
      </svg>
    </div>
  );
}

function Header() {
  return (
    <div
      className="absolute bg-[#f5f7fa] box-border content-stretch flex flex-row gap-1 items-center justify-start left-0 p-[12px] top-0 w-[315px]"
      data-name="header"
    >
      <div className="absolute border border-[#e6e9ed] border-solid inset-0 pointer-events-none" />
      <div
        className="basis-0 flex flex-col font-['Open_Sans:Bold',_sans-serif] font-bold grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[#353b48] text-[18px] text-left tracking-[0.2px]"
        style={{ fontVariationSettings: "'wdth' 100" }}
      >
        <p className="block leading-none">Hawk AI</p>
      </div>
      <Reset />
      <IconClose />
    </div>
  );
}

function Frame50() {
  return (
    <div className="bg-[#ffffff] h-[2543px] overflow-clip relative shrink-0 w-px">
      <Conversational />
      <Header />
    </div>
  );
}

export default function Frame54() {
  return (
    <div className="box-border content-stretch flex flex-row items-start justify-center p-0 relative size-full">
      <Page />
      <Frame50 />
    </div>
  );
}