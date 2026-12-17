const assetPathPrefix = "./assets";
const imgMark = `${assetPathPrefix}/814fc5ad9dd6154f.svg`;
const imgIconHome = `${assetPathPrefix}/171aa5d42c99d314.svg`;
const imgIcon = `${assetPathPrefix}/a3d17f1bcf6b8f3b.svg`;
const imgIcon1 = `${assetPathPrefix}/0bd4aeb46464ca3a.svg`;
const imgIcon2 = `${assetPathPrefix}/09ad250137d884b5.svg`;
const imgIcon3 = `${assetPathPrefix}/ddb9fd0eed801cdf.svg`;
const imgIcon4 = `${assetPathPrefix}/93ce80ca204fda02.svg`;
const imgIcon5 = `${assetPathPrefix}/7ebbaa4030f6e2d6.svg`;
const imgIcon6 = `${assetPathPrefix}/20f4f145244c489d.svg`;
const imgIcon7 = `${assetPathPrefix}/e61604e29e258c4e.svg`;
const imgIcon8 = `${assetPathPrefix}/29db7af2043768a8.svg`;
const imgIcon9 = `${assetPathPrefix}/49f4e3e3f226cc97.svg`;
const imgIcon10 = `${assetPathPrefix}/80e111b199dc8917.svg`;
const imgIcon11 = `${assetPathPrefix}/a555e95eea1ac27e.svg`;
const imgLock = `${assetPathPrefix}/6077753401035cf4.svg`;
const imgIcon12 = `${assetPathPrefix}/35735d99f6f1d1fa.svg`;
const imgIcon13 = `${assetPathPrefix}/1e4342d9331007be.svg`;
const imgIcon14 = `${assetPathPrefix}/b0da8e312fc8b1a0.svg`;
const imgIcon15 = `${assetPathPrefix}/93c446e203a9031a.svg`;
const imgIcon16 = `${assetPathPrefix}/4ee91e69373c6bc8.svg`;
const imgIcon17 = `${assetPathPrefix}/beb338ee0524751b.svg`;
const imgIcon18 = `${assetPathPrefix}/b84fa767e627254f.svg`;
const imgIcon19 = `${assetPathPrefix}/d4b2ff0a510e62e3.svg`;
const imgIcon20 = `${assetPathPrefix}/cdf37ce1063db475.svg`;
const imgIcon21 = `${assetPathPrefix}/36f48d55441849d7.svg`;
const imgIcon22 = `${assetPathPrefix}/b7ffd2a00388ebf0.svg`;
const imgIcon23 = `${assetPathPrefix}/4b345c5f020c9081.svg`;
const imgIcon24 = `${assetPathPrefix}/dbe28bd0f03187ad.svg`;
const imgIcon25 = `${assetPathPrefix}/bfd0622e621a5f96.svg`;
const imgIcon26 = `${assetPathPrefix}/845c4e83cf9dd1b8.svg`;

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "Medium";
};

function Avatar({ className, initials = "SA", size = "Medium" }: AvatarProps) {
  return (
    <div className={className || "bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[17px] size-[34px]"} data-node-id="360:74">
      <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:75">
        {initials}
      </p>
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
          <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" initials="AN" />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3295;361:113">
            Appointments
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3296" data-name="Visits">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3296;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3296;361:113">
            Visits
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3297" data-name="Patients">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3297;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3297;361:113">
            Patients
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3298" data-name="Patient messages">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3298;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3301;361:113">
            Financial overview
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3302" data-name="Invoices">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3302;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3302;361:113">
            Invoices
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3303" data-name="Payments">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3303;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3303;361:113">
            Payments
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3304" data-name="Installments">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3304;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3304;361:113">
            Installments
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3305" data-name="Refunds">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3305;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3308;361:113">
            Clinic profile
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3309" data-name="Setup checklist">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3309;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon10} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3309;361:113">
            Setup checklist
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3310" data-name="Branches">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3310;451:3265" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon11} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon12} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon13} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon14} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon15} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon17} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon18} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon19} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon21} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon22} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon23} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3324;361:113">
            Insurance companies
          </p>
        </div>
      </div>
      <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[12px] py-[10px] relative shrink-0 w-full" data-node-id="451:3325" data-name="Footer">
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3326" data-name="Notifications">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3326;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24} />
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
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon25} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3327;361:113">
            My account
          </p>
        </div>
        <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="451:3328" data-name="Collapse sidebar">
          <div className="relative shrink-0 size-[18px]" data-node-id="I451:3328;361:110" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon26} />
          </div>
          <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I451:3328;361:113">
            Collapse sidebar
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Sidebar1() {
  return <Sidebar className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-r border-solid content-stretch flex flex-col items-start relative size-full" />;
}
