const assetPathPrefix = "./assets";
const imgLeadingIcon = `${assetPathPrefix}/3689881430c382c6.svg`;
const imgIconLock = `${assetPathPrefix}/e2943da2a65b8a01.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/022c9e1d353a1d0f.svg`;
const imgIconChev = `${assetPathPrefix}/c3df725bc9a003ca.svg`;
const imgIconSearch = `${assetPathPrefix}/919cf52fb517e9ce.svg`;
const imgIconPin = `${assetPathPrefix}/81dcc6b75666b1ba.svg`;
const imgIconDown = `${assetPathPrefix}/3c359610ed6c573c.svg`;
const imgIcon = `${assetPathPrefix}/0f1c2f4d29b2c6ab.svg`;
const imgIconBell = `${assetPathPrefix}/6e69252c196c7a79.svg`;
const imgMark = `${assetPathPrefix}/814fc5ad9dd6154f.svg`;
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
const imgIcon12 = `${assetPathPrefix}/a555e95eea1ac27e.svg`;
const imgLock = `${assetPathPrefix}/6077753401035cf4.svg`;
const imgIcon13 = `${assetPathPrefix}/35735d99f6f1d1fa.svg`;
const imgIcon14 = `${assetPathPrefix}/1e4342d9331007be.svg`;
const imgIcon15 = `${assetPathPrefix}/b0da8e312fc8b1a0.svg`;
const imgIcon16 = `${assetPathPrefix}/93c446e203a9031a.svg`;
const imgIcon17 = `${assetPathPrefix}/4ee91e69373c6bc8.svg`;
const imgIcon18 = `${assetPathPrefix}/beb338ee0524751b.svg`;
const imgIcon19 = `${assetPathPrefix}/b84fa767e627254f.svg`;
const imgIcon20 = `${assetPathPrefix}/d4b2ff0a510e62e3.svg`;
const imgIcon21 = `${assetPathPrefix}/cdf37ce1063db475.svg`;
const imgIcon22 = `${assetPathPrefix}/36f48d55441849d7.svg`;
const imgIcon23 = `${assetPathPrefix}/b7ffd2a00388ebf0.svg`;
const imgIcon24 = `${assetPathPrefix}/4b345c5f020c9081.svg`;
const imgIcon25 = `${assetPathPrefix}/dbe28bd0f03187ad.svg`;
const imgIcon26 = `${assetPathPrefix}/bfd0622e621a5f96.svg`;
const imgIcon27 = `${assetPathPrefix}/845c4e83cf9dd1b8.svg`;
const imgARobot1 = `${assetPathPrefix}/f0e80063f7da8372.png`;
const imgIconArrow = `${assetPathPrefix}/ac531d6a024e325e.svg`;

type ButtonProps = {
  className?: string;
  icon?: React.ReactNode | null;
  label?: string;
  showIcon?: boolean;
  size?: "Small";
  state?: "Default";
  variant?: "Primary";
};

function Button({ className, icon = null, label = "Button", showIcon = true, size = "Small", state = "Default", variant = "Primary" }: ButtonProps) {
  return (
    <div className={className || "bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px]"} data-node-id="359:3">
      {showIcon &&
        (icon || (
          <div className="relative shrink-0 size-[16px]" data-node-id="359:4" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
          </div>
        ))}
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="359:6">
        {label}
      </p>
    </div>
  );
}

type SetupStepProps = {
  className?: string;
  direction?: "LTR";
  state?: "Next" | "Locked";
};

function SetupStep({ className, direction = "LTR", state = "Next" }: SetupStepProps) {
  const isLockedAndLtr = state === "Locked" && direction === "LTR";
  const isNextAndLtr = state === "Next" && direction === "LTR";
  return (
    <div className={className || `border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative w-[800px] ${isLockedAndLtr ? "" : "bg-[var(--pri-w,#e8f2ff)]"}`} id={isLockedAndLtr ? "node-423_2278" : "node-423_2256"}>
      <div className={`border-[1.6px] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px] ${isLockedAndLtr ? "border-[var(--line2,#d2d7de)]" : "bg-[var(--surf,white)] border-[var(--pri,#0059c8)]"}`} id={isLockedAndLtr ? "node-423_2279" : "node-423_2257"} data-name="Marker">
        <p className={`[word-break:break-word] font-["Inter:Semi_Bold"] font-semibold leading-[1.4] not-italic relative shrink-0 text-[length:var(--fs-sm,13px)] whitespace-nowrap ${isLockedAndLtr ? "text-[color:var(--ink2,#566070)]" : "text-[color:var(--pri,#0059c8)]"}`} id={isLockedAndLtr ? "node-423_2280" : "node-423_2258"}>
          5
        </p>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" id={isLockedAndLtr ? "node-423_2281" : "node-423_2259"} data-name="Text">
        <p className={`[word-break:break-word] font-["Inter:Semi_Bold"] font-semibold leading-[1.45] not-italic relative shrink-0 text-[length:var(--fs-md,14px)] whitespace-nowrap ${isLockedAndLtr ? "text-[color:var(--ink2,#566070)]" : "text-[color:var(--ink,#0f1623)]"}`} id={isLockedAndLtr ? "node-423_2282" : "node-423_2260"}>
          Roles and permissions
        </p>
        <div className={`content-stretch flex items-center overflow-clip relative shrink-0 ${isLockedAndLtr ? "gap-[4px]" : ""}`} id={isLockedAndLtr ? "node-423_2283" : "node-423_2261"} data-name="Description">
          {isNextAndLtr && (
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="423:2262">
              Clinic-defined roles mapped to the global permission catalog.
            </p>
          )}
          {isLockedAndLtr && (
            <>
              <div className="relative shrink-0 size-[14px]" data-node-id="423:2284" data-name="Icon/lock">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="423:2287">
                Needs: Clinic profile
              </p>
            </>
          )}
        </div>
      </div>
      {isNextAndLtr && <Button className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Set up" showIcon={false} />}
      {isLockedAndLtr && (
        <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center opacity-50 px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="423:2288" data-name="Action">
          <div className="relative shrink-0 size-[16px]" data-node-id="I423:2288;359:48" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I423:2288;359:50">
            Set up
          </p>
        </div>
      )}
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

type SidebarProps = {
  className?: string;
  language?: "EN";
  mode?: "Setup";
  state?: "Expanded";
};

function Sidebar({ className, language = "EN", mode = "Setup", state = "Expanded" }: SidebarProps) {
  return (
    <div className={className || "bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-r border-solid content-stretch flex flex-col h-[900px] items-start relative w-[248px]"} data-node-id="451:3282">
      <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[60px] items-center overflow-clip px-[14px] relative shrink-0 w-full" data-node-id="451:3283" data-name="Header">
        <div className="content-stretch flex gap-[4.571px] h-[38px] items-center relative shrink-0 w-[133px]" data-node-id="451:3284" data-name="Logo">
          <div className="h-[27.429px] relative shrink-0 w-[32px]" data-node-id="I451:3284;362:84" data-name="Mark">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMark} />
          </div>
          <p className="[word-break:break-word] bg-clip-text font-['Inter:Extra_Bold'] font-extrabold leading-[normal] not-italic relative shrink-0 text-[17.143px] text-[transparent] tracking-[0.3429px] whitespace-nowrap" data-node-id="I451:3284;362:92" style={{ backgroundImage: "linear-gradient(148.65858509806375deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }}>
            CLINIC
          </p>
        </div>
      </div>
      <div className="content-stretch flex items-start justify-center overflow-clip pb-[4px] pt-[12px] px-[12px] relative shrink-0 w-full" data-node-id="451:3285" data-name="Clinic">
        <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px overflow-clip p-[10px] relative rounded-[var(--r-md,10px)]" data-node-id="451:3286" data-name="Clinic card">
          <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" initials="AN" size="Medium" />
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="451:3288" data-name="Text">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="451:3289">
              Al Noor Medical Group
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="451:3290">
              Clinic Admin
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px overflow-x-clip overflow-y-auto pb-[12px] pt-[8px] px-[12px] relative w-full" data-node-id="451:3291" data-name="Nav">
        <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3292" data-name="Dashboard">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3292;361:124" data-name="Icon/home">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconHome} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-px not-italic relative text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3292;361:127">
            Dashboard
          </p>
          <div className="absolute bg-[var(--pri,#0059c8)] h-[24px] left-[-12px] rounded-br-[3px] rounded-tr-[3px] top-[8px] w-[3px]" data-node-id="I451:3292;361:130" data-name="Indicator" />
        </div>
        <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="451:3293" data-name="Group · Front desk">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="451:3294">
            Front desk
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3295" data-name="Appointments">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3295;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3295;361:113">
            Appointments
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3296" data-name="Visits">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3296;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3296;361:113">
            Visits
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3297" data-name="Patients">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3297;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3297;361:113">
            Patients
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3298" data-name="Patient messages">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3298;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3298;361:113">
            Patient messages
          </p>
        </div>
        <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="451:3299" data-name="Group · Billing">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="451:3300">
            Billing
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3301" data-name="Financial overview">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3301;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3301;361:113">
            Financial overview
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3302" data-name="Invoices">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3302;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3302;361:113">
            Invoices
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3303" data-name="Payments">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3303;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3303;361:113">
            Payments
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3304" data-name="Installments">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3304;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3304;361:113">
            Installments
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3305" data-name="Refunds">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3305;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3305;361:113">
            Refunds
          </p>
        </div>
        <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="451:3306" data-name="Group · Administration">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="451:3307">
            Administration
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3308" data-name="Clinic profile">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3308;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon10} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3308;361:113">
            Clinic profile
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3309" data-name="Setup checklist">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3309;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon11} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3309;361:113">
            Setup checklist
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3310" data-name="Branches">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3310;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon12} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3310;451:3266">
            Branches
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3310;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3311" data-name="Users">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3311;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon13} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3311;451:3266">
            Users
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3311;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3312" data-name="Staff assignments">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3312;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon14} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3312;451:3266">
            Staff assignments
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3312;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3313" data-name="Roles and permissions">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3313;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon15} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3313;451:3266">
            Roles and permissions
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3313;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3314" data-name="Doctors">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3314;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3314;451:3266">
            Doctors
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3314;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3315" data-name="Specialties">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3315;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon17} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3315;451:3266">
            Specialties
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3315;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3316" data-name="Audit log">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3316;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon18} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3316;361:113">
            Audit log
          </p>
        </div>
        <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="451:3317" data-name="Group · Configuration">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="451:3318">
            Configuration
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3319" data-name="Doctor schedules">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3319;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon19} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3319;451:3266">
            Doctor schedules
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3319;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3320" data-name="Visit types">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3320;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3320;451:3266">
            Visit types
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3320;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3321" data-name="Services and prices">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3321;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon21} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3321;451:3266">
            Services and prices
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3321;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3322" data-name="Scheduling settings">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3322;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon22} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3322;451:3266">
            Scheduling settings
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3322;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3323" data-name="Online booking">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3323;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon23} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3323;451:3266">
            Online booking
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="I451:3323;451:3271" data-name="Lock">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLock} />
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3324" data-name="Insurance companies">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3324;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3324;361:113">
            Insurance companies
          </p>
        </div>
      </div>
      <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[12px] py-[10px] relative shrink-0 w-full" data-node-id="451:3325" data-name="Footer">
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3326" data-name="Notifications">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3326;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon25} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3326;361:113">
            Notifications
          </p>
          <div className="bg-[var(--crit,#b42324)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[9px] shrink-0" data-node-id="I451:3326;361:114" data-name="Count">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="I451:3326;361:115">
              3
            </p>
          </div>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3327" data-name="My account">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3327;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon26} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3327;361:113">
            My account
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3328" data-name="Collapse sidebar">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3328;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon27} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3328;361:113">
            Collapse sidebar
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ClinicOverviewSetupNewClinic() {
  return (
    <div className="bg-[var(--bg,#f4f5f7)] content-stretch flex items-start relative size-full" data-node-id="424:2277" data-name="Clinic overview · Setup · New clinic">
      <Sidebar className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-r border-solid content-stretch flex flex-col h-[878px] items-start relative shrink-0 w-[248px]" />
      <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[1192px]" data-node-id="427:3192" data-name="Content">
        <TopBar className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative shrink-0 w-full" />
        <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative shrink-0 w-full" data-node-id="424:2476" data-name="Main">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-start not-italic overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="424:2477" data-name="Page header">
            <p className="font-['Inter:Bold'] font-bold leading-[1.15] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px]" data-node-id="424:2478">
              Clinic overview
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="424:2479">
              Al Noor Medical Group · all your branches · today
            </p>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="424:2480" data-name="Setup card (new clinic)">
            <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip px-[22px] py-[24px] relative self-stretch shrink-0 w-[320px]" data-node-id="424:2481" style={{ backgroundImage: "linear-gradient(122.28278139499656deg, rgb(0, 89, 200) 0.44647%, rgb(3, 166, 243) 26.885%, rgb(0, 117, 208) 63.772%, rgb(0, 69, 213) 75.985%, rgb(0, 34, 201) 94.87%)" }} data-name="Summary">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic opacity-85 relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="424:2482">
                New clinic
              </p>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] min-w-full not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] w-[min-content]" data-node-id="424:2483">{`Let's set up your clinic from scratch`}</p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] min-w-full not-italic opacity-88 relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="424:2484">
                Each step unlocks the ones that depend on it. You can leave and come back; progress is kept.
              </p>
              <div className="bg-white h-[8px] relative rounded-[4px] shrink-0 w-[276px]" data-node-id="424:2485" data-name="Progress" />
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="424:2486">
                0 of 10 complete
              </p>
              <div className="bg-[var(--pri-ink,white)] content-stretch flex gap-[8px] items-center min-h-[40px] overflow-clip px-[16px] relative rounded-[8px] shrink-0" data-node-id="424:2487" data-name="Start button">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="424:2488">
                  Start: Clinic profile
                </p>
                <div className="relative shrink-0 size-[16px]" data-node-id="424:2489" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow} />
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-[808px]" data-node-id="424:2491" data-name="Steps">
              <div className="bg-[var(--pri-w,#e8f2ff)] border-0 border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" data-node-id="424:2492" data-name="Step 1 · Clinic profile">
                <div className="bg-[var(--surf,white)] border-[1.6px] border-[var(--pri,#0059c8)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="I424:2492;423:2257" data-name="Marker">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2492;423:2258">
                    1
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I424:2492;423:2259" data-name="Text">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I424:2492;423:2260">
                    Clinic profile
                  </p>
                  <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="I424:2492;423:2261" data-name="Description">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2492;423:2262">
                      Name, public URL slug, phone and logo.
                    </p>
                  </div>
                </div>
                <Button className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Set up" showIcon={false} />
              </div>
              <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" data-node-id="424:2502" data-name="Step 2 · First branch">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="I424:2502;423:2279" data-name="Marker">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2502;423:2280">
                    2
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I424:2502;423:2281" data-name="Text">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I424:2502;423:2282">
                    First branch
                  </p>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="I424:2502;423:2283" data-name="Description">
                    <div className="relative shrink-0 size-[14px]" data-node-id="I424:2502;423:2284" data-name="Icon/lock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2502;423:2287">
                      Needs: Clinic profile
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center opacity-50 px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I424:2502;423:2288" data-name="Action">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I424:2502;423:2288;359:48" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2502;423:2288;359:50">
                    Set up
                  </p>
                </div>
              </div>
              <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" data-node-id="424:2517" data-name="Step 3 · Branch working hours">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="I424:2517;423:2279" data-name="Marker">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2517;423:2280">
                    3
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I424:2517;423:2281" data-name="Text">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I424:2517;423:2282">
                    Branch working hours
                  </p>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="I424:2517;423:2283" data-name="Description">
                    <div className="relative shrink-0 size-[14px]" data-node-id="I424:2517;423:2284" data-name="Icon/lock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2517;423:2287">
                      Needs: First branch
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center opacity-50 px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I424:2517;423:2288" data-name="Action">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I424:2517;423:2288;359:48" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2517;423:2288;359:50">
                    Set up
                  </p>
                </div>
              </div>
              <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" data-node-id="424:2532" data-name="Step 4 · Specialties">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="I424:2532;423:2279" data-name="Marker">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2532;423:2280">
                    4
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I424:2532;423:2281" data-name="Text">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I424:2532;423:2282">
                    Specialties
                  </p>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="I424:2532;423:2283" data-name="Description">
                    <div className="relative shrink-0 size-[14px]" data-node-id="I424:2532;423:2284" data-name="Icon/lock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2532;423:2287">
                      Needs: Clinic profile
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center opacity-50 px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I424:2532;423:2288" data-name="Action">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I424:2532;423:2288;359:48" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2532;423:2288;359:50">
                    Set up
                  </p>
                </div>
              </div>
              <SetupStep className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" state="Locked" />
              <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" data-node-id="424:2562" data-name="Step 6 · Staff and branch assignments">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="I424:2562;423:2279" data-name="Marker">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2562;423:2280">
                    6
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I424:2562;423:2281" data-name="Text">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I424:2562;423:2282">
                    Staff and branch assignments
                  </p>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="I424:2562;423:2283" data-name="Description">
                    <div className="relative shrink-0 size-[14px]" data-node-id="I424:2562;423:2284" data-name="Icon/lock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2562;423:2287">
                      Needs: Roles and permissions, First branch
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center opacity-50 px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I424:2562;423:2288" data-name="Action">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I424:2562;423:2288;359:48" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2562;423:2288;359:50">
                    Set up
                  </p>
                </div>
              </div>
              <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" data-node-id="424:2577" data-name="Step 7 · Doctor profiles and schedules">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="I424:2577;423:2279" data-name="Marker">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2577;423:2280">
                    7
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I424:2577;423:2281" data-name="Text">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I424:2577;423:2282">
                    Doctor profiles and schedules
                  </p>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="I424:2577;423:2283" data-name="Description">
                    <div className="relative shrink-0 size-[14px]" data-node-id="I424:2577;423:2284" data-name="Icon/lock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2577;423:2287">
                      Needs: Staff and branch assignments, Specialties, Branch working hours
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center opacity-50 px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I424:2577;423:2288" data-name="Action">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I424:2577;423:2288;359:48" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2577;423:2288;359:50">
                    Set up
                  </p>
                </div>
              </div>
              <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" data-node-id="424:2592" data-name="Step 8 · Visit types">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="I424:2592;423:2279" data-name="Marker">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2592;423:2280">
                    8
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I424:2592;423:2281" data-name="Text">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I424:2592;423:2282">
                    Visit types
                  </p>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="I424:2592;423:2283" data-name="Description">
                    <div className="relative shrink-0 size-[14px]" data-node-id="I424:2592;423:2284" data-name="Icon/lock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2592;423:2287">
                      Needs: Clinic profile
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center opacity-50 px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I424:2592;423:2288" data-name="Action">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I424:2592;423:2288;359:48" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2592;423:2288;359:50">
                    Set up
                  </p>
                </div>
              </div>
              <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" data-node-id="424:2607" data-name="Step 9 · Services and prices">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="I424:2607;423:2279" data-name="Marker">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2607;423:2280">
                    9
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I424:2607;423:2281" data-name="Text">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I424:2607;423:2282">
                    Services and prices
                  </p>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="I424:2607;423:2283" data-name="Description">
                    <div className="relative shrink-0 size-[14px]" data-node-id="I424:2607;423:2284" data-name="Icon/lock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2607;423:2287">
                      Needs: Specialties, First branch
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center opacity-50 px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I424:2607;423:2288" data-name="Action">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I424:2607;423:2288;359:48" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2607;423:2288;359:50">
                    Set up
                  </p>
                </div>
              </div>
              <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[14px] items-center min-h-[64px] px-[20px] py-[12px] relative shrink-0 w-full" data-node-id="424:2622" data-name="Step 10 · Online booking and late arrivals">
                <div className="border-[1.6px] border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[28px]" data-node-id="I424:2622;423:2279" data-name="Marker">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2622;423:2280">
                    10
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I424:2622;423:2281" data-name="Text">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I424:2622;423:2282">
                    Online booking and late arrivals
                  </p>
                  <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="I424:2622;423:2283" data-name="Description">
                    <div className="relative shrink-0 size-[14px]" data-node-id="I424:2622;423:2284" data-name="Icon/lock">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconLock} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2622;423:2287">
                      Needs: Doctor profiles and schedules, Visit types
                    </p>
                  </div>
                </div>
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center opacity-50 px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I424:2622;423:2288" data-name="Action">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I424:2622;423:2288;359:48" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I424:2622;423:2288;359:50">
                    Set up
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute h-[283px] left-[84px] top-[486px] w-[205px]" data-node-id="430:18153" data-name="a Robot 1">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgARobot1} />
          </div>
        </div>
      </div>
    </div>
  );
}
