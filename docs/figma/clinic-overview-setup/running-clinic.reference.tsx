const assetPathPrefix = "./assets";
const imgIconCheck = `${assetPathPrefix}/becbbfe34049dd89.svg`;
const imgIconChev = `${assetPathPrefix}/c3df725bc9a003ca.svg`;
const imgIconSearch = `${assetPathPrefix}/919cf52fb517e9ce.svg`;
const imgIconPin = `${assetPathPrefix}/81dcc6b75666b1ba.svg`;
const imgIconDown = `${assetPathPrefix}/3c359610ed6c573c.svg`;
const imgIcon = `${assetPathPrefix}/0f1c2f4d29b2c6ab.svg`;
const imgIconBell = `${assetPathPrefix}/6e69252c196c7a79.svg`;
const imgMark = `${assetPathPrefix}/dd0a652310ba9495.svg`;
const imgIconHome = `${assetPathPrefix}/171aa5d42c99d314.svg`;
const imgIcon1 = `${assetPathPrefix}/a3d17f1bcf6b8f3b.svg`;
const imgIcon2 = `${assetPathPrefix}/0bd4aeb46464ca3a.svg`;
const imgIcon3 = `${assetPathPrefix}/09ad250137d884b5.svg`;
const imgIcon4 = `${assetPathPrefix}/ddb9fd0eed801cdf.svg`;
const imgIcon5 = `${assetPathPrefix}/93ce80ca204fda02.svg`;
const imgIcon6 = `${assetPathPrefix}/7ebbaa4030f6e2d6.svg`;
const imgIcon7 = `${assetPathPrefix}/20f4f145244c489d.svg`;
const imgIcon8 = `${assetPathPrefix}/e61604e29e258c4e.svg`;
const imgIcon9 = `${assetPathPrefix}/29db7af2043768a8.svg`;
const imgIcon10 = `${assetPathPrefix}/49f4e3e3f226cc97.svg`;
const imgIcon11 = `${assetPathPrefix}/80e111b199dc8917.svg`;
const imgIcon12 = `${assetPathPrefix}/21def856093d1d2f.svg`;
const imgIcon13 = `${assetPathPrefix}/bfd0622e621a5f96.svg`;
const imgIcon14 = `${assetPathPrefix}/5e5ef77b29402417.svg`;
const imgIcon15 = `${assetPathPrefix}/b88d4b9d0075f318.svg`;
const imgIcon16 = `${assetPathPrefix}/b9bb5c24563e7de3.svg`;
const imgIcon17 = `${assetPathPrefix}/beb338ee0524751b.svg`;
const imgIcon18 = `${assetPathPrefix}/9d223e5416121101.svg`;
const imgIcon19 = `${assetPathPrefix}/5b26f034ba9b5e6c.svg`;
const imgIcon20 = `${assetPathPrefix}/8789a9e4d473423c.svg`;
const imgIcon21 = `${assetPathPrefix}/36f48d55441849d7.svg`;
const imgLock = `${assetPathPrefix}/6077753401035cf4.svg`;
const imgIcon22 = `${assetPathPrefix}/b7ffd2a00388ebf0.svg`;
const imgIcon23 = `${assetPathPrefix}/4b345c5f020c9081.svg`;
const imgIcon24 = `${assetPathPrefix}/dbe28bd0f03187ad.svg`;
const imgIcon25 = `${assetPathPrefix}/845c4e83cf9dd1b8.svg`;
const imgIconLock = `${assetPathPrefix}/e1a346bf44478e71.svg`;

type SetupItemProps = {
  className?: string;
  direction?: "LTR";
  state?: "Done" | "Ready";
};

function SetupItem({ className, direction = "LTR", state = "Done" }: SetupItemProps) {
  const isReadyAndLtr = state === "Ready" && direction === "LTR";
  return (
    <div className={className || "content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] w-[270px]"} id={isReadyAndLtr ? "node-423_2353" : "node-423_2345"}>
      <div className={`relative rounded-[10px] shrink-0 size-[20px] ${isReadyAndLtr ? "border-[1.6px] border-[var(--line2,#d2d7de)] border-solid" : "bg-[var(--good,#0b7a26)] content-stretch flex items-center justify-center overflow-clip"}`} id={isReadyAndLtr ? "node-423_2354" : "node-423_2346"} data-name="Marker">
        {state === "Done" && direction === "LTR" && (
          <div className="relative shrink-0 size-[12px]" data-node-id="423:2347" data-name="Icon/check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
          </div>
        )}
      </div>
      <p className={`[word-break:break-word] font-["Inter:Regular"] font-normal leading-[1.45] not-italic relative shrink-0 whitespace-nowrap ${isReadyAndLtr ? "text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" : "[text-decoration-skip-ink:none] [text-underline-position:from-font] decoration-from-font decoration-solid line-through text-[14px] text-[color:var(--ink3,#646e7f)]"}`} id={isReadyAndLtr ? "node-423_2355" : "node-423_2349"}>
        Visit types
      </p>
    </div>
  );
}

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "Small" | "Medium";
};

function Avatar({ className, initials = "SA", size = "Small" }: AvatarProps) {
  const isMedium = size === "Medium";
  return (
    <div className={className || `bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative ${isMedium ? "rounded-[17px] size-[34px]" : "rounded-[15px] size-[30px]"}`} id={isMedium ? "node-360_74" : "node-360_72"}>
      {size === "Small" && (
        <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="360:73">
          {initials}
        </p>
      )}
      {isMedium && (
        <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:75">
          {initials}
        </p>
      )}
    </div>
  );
}

type TopBarProps = {
  className?: string;
  branch?: string;
  currentPage?: string;
  showBranch?: boolean;
};

function TopBar({ className, branch = "All branches", currentPage = "Dashboard", showBranch = true }: TopBarProps) {
  return (
    <div className={className || "bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative w-[1192px]"} data-node-id="427:3153" data-name="Top Bar">
      <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip relative" data-node-id="427:3154" data-name="Breadcrumbs">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="427:3155">
          Al Noor Medical Group
        </p>
        <div className="relative shrink-0 size-[14px]" data-node-id="427:3156" data-name="Icon/chev">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChev} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="427:3158">
          {currentPage}
        </p>
      </div>
      <div className="bg-[var(--bg,#f4f5f7)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[8px] h-[38px] items-center overflow-clip pl-[12px] pr-[8px] relative rounded-[8px] shrink-0 w-[355px]" data-node-id="427:3159" data-name="Search">
        <div className="relative shrink-0 size-[16px]" data-node-id="427:3160" data-name="Icon/search">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSearch} />
        </div>
        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="427:3163">
          Search
        </p>
        <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center min-h-[22px] overflow-clip px-[6px] relative rounded-[6px] shrink-0" data-node-id="427:3164" data-name="Kbd">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="427:3165">
            Ctrl K
          </p>
        </div>
      </div>
      {showBranch && (
        <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[8px] items-center min-h-[38px] overflow-clip px-[12px] relative rounded-[8px] shrink-0" data-node-id="427:3166" data-name="Branch">
          <div className="relative shrink-0 size-[16px]" data-node-id="427:3167" data-name="Icon/pin">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPin} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="427:3170">
            {branch}
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="427:3171" data-name="Icon/down">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconDown} />
          </div>
        </div>
      )}
      <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="427:3173" data-name="Theme">
        <div className="relative shrink-0 size-[18px]" data-node-id="I427:3173;360:39" data-name="Icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-node-id="427:3178" data-name="Language">
        <p className="[word-break:break-word] font-['Noto_Sans_Arabic:SemiBold'] font-semibold leading-[1.5] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" dir="auto" data-node-id="427:3179" style={{ fontVariationSettings: '"wdth" 100' }}>
          ع
        </p>
      </div>
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="427:3180" data-name="Notifications">
        <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="427:3181" data-name="Icon Button">
          <div className="relative shrink-0 size-[18px]" data-node-id="I427:3181;360:39" data-name="Icon/bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell} />
          </div>
        </div>
        <div className="absolute bg-[var(--crit,#b42324)] border-2 border-[var(--surf,white)] border-solid content-stretch flex items-center justify-center left-[20px] min-w-[18px] overflow-clip px-[5px] rounded-[9px] size-[18px] top-[2px]" data-node-id="427:3187" data-name="Count">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="427:3188">
            3
          </p>
        </div>
      </div>
      <div className="content-stretch flex items-center overflow-clip p-[3px] relative rounded-[99px] shrink-0" data-node-id="427:3191" data-name="Account menu">
        <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
      </div>
    </div>
  );
}

type LogoProps = {
  className?: string;
  type?: "Horizontal";
};

function Logo({ className, type = "Horizontal" }: LogoProps) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-center relative"} data-node-id="362:83">
      <div className="h-[48px] relative shrink-0 w-[56px]" data-node-id="362:84" data-name="Mark">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMark} />
      </div>
      <p className="[word-break:break-word] bg-clip-text font-['Inter:Extra_Bold'] font-extrabold leading-[normal] not-italic relative shrink-0 text-[30px] text-[transparent] tracking-[0.6px] whitespace-nowrap" data-node-id="362:92" style={{ backgroundImage: "linear-gradient(149.1809049804011deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }}>
        CLINIC
      </p>
    </div>
  );
}

export default function ClinicOverviewSetupRunningClinicEn() {
  return (
    <div className="bg-[var(--bg,#f4f5f7)] content-stretch flex items-start relative size-full" data-node-id="424:3667" data-name="Clinic overview · Setup · Running clinic · EN">
      <div className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-r border-solid content-stretch flex flex-col h-full items-start relative shrink-0 w-[248px]" data-node-id="424:3668" data-name="Sidebar">
        <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[60px] items-center overflow-clip px-[14px] relative shrink-0 w-full" data-node-id="I424:3668;451:3283" data-name="Header">
          <Logo className="content-stretch flex gap-[4.571px] h-[38px] items-center relative shrink-0 w-[133px]" />
        </div>
        <div className="content-stretch flex items-start justify-center overflow-clip pb-[4px] pt-[12px] px-[12px] relative shrink-0 w-full" data-node-id="I424:3668;451:3285" data-name="Clinic">
          <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px overflow-clip p-[10px] relative rounded-[var(--r-md,10px)]" data-node-id="I424:3668;451:3286" data-name="Clinic card">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" initials="AN" size="Medium" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="I424:3668;451:3288" data-name="Text">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3289">
                Al Noor Medical Group
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="I424:3668;451:3290">
                Clinic Admin
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px overflow-x-clip overflow-y-auto pb-[12px] pt-[8px] px-[12px] relative w-full" data-node-id="I424:3668;451:3291" data-name="Nav">
          <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3292" data-name="Dashboard">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3292;361:124" data-name="Icon/home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHome} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-px not-italic relative text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3292;361:127">
              Dashboard
            </p>
            <div className="absolute bg-[var(--pri,#0059c8)] h-[24px] left-[-12px] rounded-br-[3px] rounded-tr-[3px] top-[8px] w-[3px]" data-node-id="I424:3668;451:3292;361:130" data-name="Indicator" />
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I424:3668;451:3293" data-name="Group · Front desk">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I424:3668;451:3294">
              Front desk
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3295" data-name="Appointments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3295;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3295;361:113">
              Appointments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3296" data-name="Visits">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3296;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3296;361:113">
              Visits
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3297" data-name="Patients">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3297;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3297;361:113">
              Patients
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3298" data-name="Patient messages">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3298;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3298;361:113">
              Patient messages
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I424:3668;451:3299" data-name="Group · Billing">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I424:3668;451:3300">
              Billing
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3301" data-name="Financial overview">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3301;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3301;361:113">
              Financial overview
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3302" data-name="Invoices">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3302;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3302;361:113">
              Invoices
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3303" data-name="Payments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3303;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3303;361:113">
              Payments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3304" data-name="Installments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3304;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3304;361:113">
              Installments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3305" data-name="Refunds">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3305;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3305;361:113">
              Refunds
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I424:3668;451:3306" data-name="Group · Administration">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I424:3668;451:3307">
              Administration
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3308" data-name="Clinic profile">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3308;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon10} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3308;361:113">
              Clinic profile
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3309" data-name="Setup checklist">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3309;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon11} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3309;361:113">
              Setup checklist
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3310" data-name="Branches">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3310;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon12} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3310;361:113">
              Branches
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3311" data-name="Users">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3311;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon13} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3311;361:113">
              Users
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3312" data-name="Staff assignments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3312;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3312;361:113">
              Staff assignments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3313" data-name="Roles and permissions">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3313;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon14} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3313;361:113">
              Roles and permissions
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3314" data-name="Doctors">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3314;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon15} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3314;361:113">
              Doctors
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3315" data-name="Specialties">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3315;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3315;361:113">
              Specialties
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3316" data-name="Audit log">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3316;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon17} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3316;361:113">
              Audit log
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I424:3668;451:3317" data-name="Group · Configuration">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I424:3668;451:3318">
              Configuration
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3319" data-name="Doctor schedules">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3319;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon18} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3319;361:113">
              Doctor schedules
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3320" data-name="Visit types">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3320;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon19} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3320;361:113">
              Visit types
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3321" data-name="Services and prices">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3321;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3321;361:113">
              Services and prices
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3322" data-name="Scheduling settings">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3322;451:3265" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon21} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3322;451:3266">
              Scheduling settings
            </p>
            <div className="relative shrink-0 size-[16px]" data-node-id="I424:3668;451:3322;451:3271" data-name="Lock">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3323" data-name="Online booking">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3323;451:3265" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon22} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3323;451:3266">
              Online booking
            </p>
            <div className="relative shrink-0 size-[16px]" data-node-id="I424:3668;451:3323;451:3271" data-name="Lock">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3324" data-name="Insurance companies">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3324;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon23} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3324;361:113">
              Insurance companies
            </p>
          </div>
        </div>
        <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[12px] py-[10px] relative shrink-0 w-full" data-node-id="I424:3668;451:3325" data-name="Footer">
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3326" data-name="Notifications">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3326;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3326;361:113">
              Notifications
            </p>
            <div className="bg-[var(--crit,#b42324)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[9px] shrink-0" data-node-id="I424:3668;451:3326;361:114" data-name="Count">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="I424:3668;451:3326;361:115">
                3
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3327" data-name="My account">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3327;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon13} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3327;361:113">
              My account
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I424:3668;451:3328" data-name="Collapse sidebar">
            <div className="relative shrink-0 size-[18px]" data-node-id="I424:3668;451:3328;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon25} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I424:3668;451:3328;361:113">
              Collapse sidebar
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[1192px]" data-node-id="427:3264" data-name="Content">
        <TopBar className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative shrink-0 w-full" />
        <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative shrink-0 w-full" data-node-id="424:3866" data-name="Main">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="424:3867" data-name="Page header">
            <p className="font-['Inter:Bold'] font-bold leading-[1.15] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px]" data-node-id="424:3868">
              Clinic overview
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="424:3869">
              Al Noor Medical Group · all your branches · today
            </p>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--pri-l,#bcdcff)] border-solid content-stretch flex items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="430:18695" data-name="Setup card (running clinic)">
            <div className="content-stretch flex flex-col gap-[8px] items-start overflow-clip px-[20px] py-[18px] relative self-stretch shrink-0 w-[280px]" data-node-id="430:18696" style={{ backgroundImage: "linear-gradient(150.7394839249958deg, rgb(0, 89, 200) 0.44647%, rgb(3, 166, 243) 26.885%, rgb(0, 117, 208) 63.772%, rgb(0, 69, 213) 75.985%, rgb(0, 34, 201) 94.87%), linear-gradient(90deg, var(--pri-w,rgb(232, 242, 255)) 0%, var(--pri-w,rgb(232, 242, 255)) 100%)" }} data-name="Summary">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] min-w-full not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-lg,16px)] w-[min-content]" data-node-id="430:18697">
                Finish setting up your clinic
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="430:18698">
                Online booking and billing stay limited until these are done. Shown only while setup is incomplete.
              </p>
              <div className="bg-[var(--surf,white)] h-[8px] overflow-clip relative rounded-[4px] shrink-0 w-[240px]" data-node-id="430:18699" data-name="Progress">
                <div className="absolute bg-[var(--pri,#0059c8)] h-[8px] left-0 rounded-[4px] top-0 w-[144px]" data-node-id="430:18700" data-name="Value" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="430:18701">
                6 of 10 complete
              </p>
              <div className="content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="430:18702" data-name="Open setup checklist">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I430:18702;359:78">
                  Open setup checklist
                </p>
              </div>
            </div>
            <div className="content-center flex flex-wrap gap-[2px_10px] items-center overflow-clip px-[10px] py-[8px] relative shrink-0 w-[848px]" data-node-id="430:18703" data-name="Steps">
              <div className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" data-node-id="430:18704" data-name="Clinic profile">
                <div className="bg-[var(--good,#0b7a26)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I430:18704;423:2346" data-name="Marker">
                  <div className="relative shrink-0 size-[12px]" data-node-id="I430:18704;423:2347" data-name="Icon/check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                  </div>
                </div>
                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Inter:Regular'] font-normal leading-[1.45] line-through not-italic relative shrink-0 text-[14px] text-[color:var(--ink3,#646e7f)] whitespace-nowrap" data-node-id="I430:18704;423:2349">
                  Clinic profile
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" data-node-id="430:18705" data-name="First branch">
                <div className="bg-[var(--good,#0b7a26)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I430:18705;423:2346" data-name="Marker">
                  <div className="relative shrink-0 size-[12px]" data-node-id="I430:18705;423:2347" data-name="Icon/check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                  </div>
                </div>
                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Inter:Regular'] font-normal leading-[1.45] line-through not-italic relative shrink-0 text-[14px] text-[color:var(--ink3,#646e7f)] whitespace-nowrap" data-node-id="I430:18705;423:2349">
                  First branch
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" data-node-id="430:18706" data-name="Branch working hours">
                <div className="bg-[var(--good,#0b7a26)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I430:18706;423:2346" data-name="Marker">
                  <div className="relative shrink-0 size-[12px]" data-node-id="I430:18706;423:2347" data-name="Icon/check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                  </div>
                </div>
                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Inter:Regular'] font-normal leading-[1.45] line-through not-italic relative shrink-0 text-[14px] text-[color:var(--ink3,#646e7f)] whitespace-nowrap" data-node-id="I430:18706;423:2349">
                  Branch working hours
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" data-node-id="430:18707" data-name="Specialties">
                <div className="bg-[var(--good,#0b7a26)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I430:18707;423:2346" data-name="Marker">
                  <div className="relative shrink-0 size-[12px]" data-node-id="I430:18707;423:2347" data-name="Icon/check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                  </div>
                </div>
                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Inter:Regular'] font-normal leading-[1.45] line-through not-italic relative shrink-0 text-[14px] text-[color:var(--ink3,#646e7f)] whitespace-nowrap" data-node-id="I430:18707;423:2349">
                  Specialties
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" data-node-id="430:18708" data-name="Roles and permissions">
                <div className="bg-[var(--good,#0b7a26)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I430:18708;423:2346" data-name="Marker">
                  <div className="relative shrink-0 size-[12px]" data-node-id="I430:18708;423:2347" data-name="Icon/check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                  </div>
                </div>
                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Inter:Regular'] font-normal leading-[1.45] line-through not-italic relative shrink-0 text-[14px] text-[color:var(--ink3,#646e7f)] whitespace-nowrap" data-node-id="I430:18708;423:2349">
                  Roles and permissions
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" data-node-id="430:18709" data-name="Staff and branch assignments">
                <div className="bg-[var(--good,#0b7a26)] content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I430:18709;423:2346" data-name="Marker">
                  <div className="relative shrink-0 size-[12px]" data-node-id="I430:18709;423:2347" data-name="Icon/check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                  </div>
                </div>
                <p className="[text-decoration-skip-ink:none] [text-underline-position:from-font] [word-break:break-word] decoration-from-font decoration-solid font-['Inter:Regular'] font-normal leading-[1.45] line-through not-italic relative shrink-0 text-[14px] text-[color:var(--ink3,#646e7f)] whitespace-nowrap" data-node-id="I430:18709;423:2349">
                  Staff and branch assignments
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" data-node-id="430:18710" data-name="Doctor profiles and schedules">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I430:18710;423:2351" data-name="Marker" />
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I430:18710;423:2352">
                  Doctor profiles and schedules
                </p>
              </div>
              <SetupItem className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" state="Ready" />
              <div className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" data-node-id="430:18712" data-name="Services and prices">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I430:18712;423:2354" data-name="Marker" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I430:18712;423:2355">
                  Services and prices
                </p>
              </div>
              <div className="content-stretch flex gap-[10px] h-[44px] items-center px-[8px] relative rounded-[8px] shrink-0 w-[268px]" data-node-id="430:18713" data-name="Online booking and late arrivals">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-dashed content-stretch flex items-center justify-center overflow-clip relative rounded-[10px] shrink-0 size-[20px]" data-node-id="I430:18713;423:2357" data-name="Marker">
                  <div className="relative shrink-0 size-[12px]" data-node-id="I430:18713;423:2358" data-name="Icon/lock">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I430:18713;423:2361">
                  Online booking and late arrivals
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
