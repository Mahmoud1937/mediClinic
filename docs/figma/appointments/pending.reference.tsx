const assetPathPrefix = "../../../src/assets/appointments";
const imgIcon = `${assetPathPrefix}/e237b08cb1e5b082.svg`;
const imgDot = `${assetPathPrefix}/c9ca50dfbd23dfb3.svg`;
const imgIconCal = `${assetPathPrefix}/d6e0befc913ad5f4.svg`;
const imgIconClock = `${assetPathPrefix}/b7d91d18db0ace4a.svg`;
const imgIconSteth = `${assetPathPrefix}/c1e2a5b3a422a510.svg`;
const imgIconBuilding = `${assetPathPrefix}/d6b37c3bc0a629b4.svg`;
const imgIconWallet = `${assetPathPrefix}/ea31a99fe2c620ac.svg`;
const imgLeadingIcon = `${assetPathPrefix}/fba2a9307570ddf1.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/e198b458d52a4b47.svg`;
const imgIconCal1 = `${assetPathPrefix}/a28530c3a8287310.svg`;
const imgIconMail = `${assetPathPrefix}/b21d043ef784f89d.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/d2f6357e204c700d.svg`;
const imgIconActivity = `${assetPathPrefix}/52dc98d64e849821.svg`;
const imgIconClock1 = `${assetPathPrefix}/d17fd702e919bd94.svg`;
const imgDotWrap = `${assetPathPrefix}/84154d2bce7999fa.svg`;
const imgIconArrow = `${assetPathPrefix}/ac531d6a024e325e.svg`;
const imgIconUsers = `${assetPathPrefix}/9c32a85274321b45.svg`;
const imgIconArrow1 = `${assetPathPrefix}/11c121c64eae7f20.svg`;
const imgIconList = `${assetPathPrefix}/8652b9f0c10eea50.svg`;

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "Small";
};

function Avatar({ className, initials = "SA", size = "Small" }: AvatarProps) {
  return (
    <div className={className || "bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] size-[30px]"} data-node-id="360:72">
      <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="360:73">
        {initials}
      </p>
    </div>
  );
}

type AlertProps = {
  className?: string;
  description?: string;
  showTitle?: boolean;
  title?: string;
  tone?: "Info";
};

function Alert({ className, description = "Short explanation of what happened and what to do next.", showTitle = true, title = "Alert title", tone = "Info" }: AlertProps) {
  return (
    <div className={className || "bg-[var(--pri-w,#e8f2ff)] border border-[var(--pri-l,#bcdcff)] border-solid content-stretch flex gap-[12px] items-start px-[14px] py-[12px] relative rounded-[var(--r-md,10px)] w-[480px]"} data-node-id="361:80">
      <div className="relative shrink-0 size-[18px]" data-node-id="361:81" data-name="Icon">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="361:84" data-name="Body">
        {showTitle && (
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 w-full" data-node-id="361:85">
            {title}
          </p>
        )}
        <p className="font-['Inter:Regular'] font-normal relative shrink-0 w-full" data-node-id="361:86">
          {description}
        </p>
      </div>
    </div>
  );
}

type BadgeProps = {
  className?: string;
  label?: string;
  showDot?: boolean;
  tone?: "Info";
};

function Badge({ className, label = "Status", showDot = true, tone = "Info" }: BadgeProps) {
  return (
    <div className={className || "bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)]"} data-node-id="360:55">
      {showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:56" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
        </div>
      )}
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:57">
        {label}
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative size-full" data-node-id="464:6941" data-name="Page">
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="464:6946" data-name="Hero">
        <div className="absolute h-[72px] left-[-1px] right-[-1px] top-[-1px]" data-node-id="464:6947" style={{ backgroundImage: "linear-gradient(174.7977620714357deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }} data-name="Banner" />
        <div className="content-stretch flex gap-[18px] items-start pb-[20px] pt-[38px] px-[22px] relative shrink-0 w-full" data-node-id="464:6948" data-name="Hero body">
          <div className="bg-[var(--pri-w,#e8f2ff)] border-4 border-[var(--surf,white)] border-solid content-stretch flex items-center justify-center relative rounded-[28px] shrink-0 size-[88px]" data-node-id="464:6949" data-name="Avatar">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.25] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="I464:6949;360:77">
              YA
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pt-[40px] relative" data-node-id="464:6951" data-name="Text">
            <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="464:6952" data-name="Name">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="464:6953">
                Youssef Ali
              </p>
              <Badge className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Pending approval" />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6954">
              MRN-010274 · 41 y · Male · Examination
            </p>
            <div className="content-center flex flex-wrap gap-[18px] items-center relative shrink-0 w-full" data-node-id="464:6955" data-name="Meta">
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6956" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:6957" data-name="Icon/cal">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6960">
                  Tue, Dec 15, 10:30 – 10:50
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6961" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:6962" data-name="Icon/clock">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6965">
                  20 min
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6966" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:6967" data-name="Icon/steth">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSteth} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6971">
                  Dr. Hany Samir
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6972" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:6973" data-name="Icon/building">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBuilding} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6976">
                  Northgate
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6977" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:6978" data-name="Icon/wallet">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6982">
                  Self-pay
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-center pt-[40px] relative shrink-0" data-node-id="464:6983" data-name="Actions">
            <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:6685" data-name="Button · Approve">
              <div className="relative shrink-0 size-[18px]" data-node-id="I464:6685;359:16" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:6685;359:18">
                Approve
              </p>
            </div>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:6690" data-name="Button · Reject">
              <div className="relative shrink-0 size-[18px]" data-node-id="I464:6690;359:52" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:6690;359:54">
                Reject
              </p>
            </div>
          </div>
        </div>
        <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex items-center px-[22px] py-[12px] relative shrink-0 w-full" data-node-id="464:6984" data-name="Hero foot">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6945">
            No known allergies
          </p>
        </div>
      </div>
      <Alert className="bg-[var(--pri-w,#e8f2ff)] border border-[var(--pri-l,#bcdcff)] border-solid content-stretch flex gap-[12px] items-start px-[14px] py-[12px] relative rounded-[var(--r-md,10px)] shrink-0 w-full" description="The slot is still free." title="Online request waiting for approval." />
      <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-node-id="464:6992" data-name="Split">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px relative" data-node-id="464:6993" data-name="Main">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7026" data-name="Card · Appointment details">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7027" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7028" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7029" data-name="Icon/cal">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7032" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:7033">
                  Appointment details
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7034">
                  What was booked, for whom and how.
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-center flex flex-wrap font-['Inter:Regular'] font-normal gap-[16px_20px] items-center not-italic relative shrink-0 w-full" data-node-id="464:6995" data-name="Key values">
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6996" data-name="Doctor">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6997">
                  Doctor
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6998">
                  Dr. Hany Samir
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6999" data-name="Branch">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7000">
                  Branch
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7001">
                  Northgate
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7002" data-name="Scheduled">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7003">
                  Scheduled
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7004">
                  Tue, Dec 15, 10:30 – 10:50
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7005" data-name="Duration">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7006">
                  Duration
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7007">
                  20 min
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7008" data-name="Visit type">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7009">
                  Visit type
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7010">
                  Examination
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7011" data-name="Requested service">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7012">
                  Requested service
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7013">
                  Not provided
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7014" data-name="Booking source">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7015">
                  Booking source
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7016">
                  Online
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7017" data-name="Payer">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7018">
                  Payer
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7019">
                  Self-pay
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7020" data-name="Created">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7021">
                  Created
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7022">
                  Dec 12, 2026, 14:02
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[660px]" data-node-id="464:7023" data-name="Notes">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7024">
                  Notes
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7025">
                  Not provided
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7036" data-name="Card · Messages to the patient">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="464:7037" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7038" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7039" data-name="Icon/mail">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMail} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7042" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:7043">
                  Messages to the patient
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7044">
                  Confirmations, reminders and changes sent for this appointment.
                </p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="496:12878" data-name="Button · Send message">
                <div className="relative shrink-0 size-[16px]" data-node-id="I496:12878;359:40" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I496:12878;359:42">
                  Send message
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] w-full" data-node-id="464:7035">
              No messages yet. A confirmation is queued when the request is approved.
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[400px]" data-node-id="464:6994" data-name="Side">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7046" data-name="Card · Visit">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7047" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7048" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7049" data-name="Icon/activity">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconActivity} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:7051" data-name="Title">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:7052">
                  Visit
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] w-full" data-node-id="464:7045">{`No visit yet. It's created when the patient checks in.`}</p>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7062" data-name="Card · Status history">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7063" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7064" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7065" data-name="Icon/clock">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock1} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7068" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:7069">
                  Status history
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7070">
                  1 change
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="464:7053" data-name="Timeline">
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7054" data-name="Event">
                <div className="h-[16px] relative shrink-0 w-[12px]" data-node-id="464:7056" data-name="Dot wrap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDotWrap} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative" data-node-id="464:7057" data-name="Body">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7058">
                    Pending approval
                  </p>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7059">
                    Dec 14, 21:40 · Online booking
                  </p>
                  <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-col items-start px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="464:7060" data-name="Reason">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:7061">
                      Requested from the public Clinic site
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7102" data-name="Card · Related">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7103" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7104" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7105" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:7107" data-name="Title">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:7108">
                  Related
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="464:7071" data-name="Links">
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:7072" data-name="Link · Patient profile">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7073" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:7074" data-name="Icon/users">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUsers} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7078" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:7079">
                    Patient profile
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7080">
                    Contacts, history and documents
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7081" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:7083" data-name="Link · Doctor schedule">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7084" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:7085" data-name="Icon/cal">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7088" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:7089">
                    Doctor schedule
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7090">
                    Working hours and leave
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7091" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:7093" data-name="Link · All appointments">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7094" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:7095" data-name="Icon/list">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7097" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:7098">
                    All appointments
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7099">
                    Back to the appointment list
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7100" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start left-[32px] overflow-clip pb-[20px] pt-[18px] px-[20px] rounded-[12px] top-[823px] w-[708px]" data-node-id="464:7116" data-name="Card · Change history">
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7117" data-name="Header">
          <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7118" data-name="Icon tile">
            <div className="relative shrink-0 size-[16px]" data-node-id="464:7119" data-name="Icon/list">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7121" data-name="Title">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:7122">
              Change history
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7123">
              Every change to this record, from the audit log.
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="464:7109" data-name="Changes">
          <div className="content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:7110" data-name="Change">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="OB" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7113" data-name="Text">
              <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:7114">
                Online request for Youssef Ali on Dec 15, 10:30 received
              </p>
              <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7115">
                Online booking · Dec 14, 21:40
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
