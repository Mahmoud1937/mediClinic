const assetPathPrefix = "../../../src/assets/appointments";
const imgIcon = `${assetPathPrefix}/81d083276adc081b.svg`;

export default function Page() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative size-full" data-node-id="464:8837" data-name="Page">
      <div className="content-stretch flex gap-[16px] h-[49px] items-start relative shrink-0 w-full" data-node-id="464:8838" data-name="Page header">
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:8839" data-name="Title">
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.15] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px] whitespace-nowrap" data-node-id="464:8840">
            Appointment not available
          </p>
        </div>
        <div className="relative shrink-0 size-[100px]" data-node-id="464:8841" data-name="Actions" />
      </div>
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="464:8842" data-name="Not available">
        <div className="content-stretch flex flex-col items-center px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="464:8856" data-name="Empty">
          <div className="content-stretch flex flex-col gap-[10px] items-center px-[20px] py-[40px] relative shrink-0 w-[440px]" data-node-id="464:8843" data-name="Empty State">
            <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[52px]" data-node-id="I464:8843;362:126" data-name="Icon box">
              <div className="relative shrink-0 size-[24px]" data-node-id="I464:8843;362:127" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="I464:8843;362:130">{`This appointment isn't available`}</p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] text-center whitespace-nowrap" data-node-id="I464:8843;362:131">{`It doesn't exist or belongs to a branch outside your access.`}</p>
            <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="I464:8843;362:132" data-name="Action">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:8843;362:132;359:18">
                Back to appointments
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
