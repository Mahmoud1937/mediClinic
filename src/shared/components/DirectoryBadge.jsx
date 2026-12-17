import DirectoryIcon from './DirectoryIcon'
export default function DirectoryBadge({active=true,children,current=false}){
  return <span className={`directory-badge${current?' directory-badge-info':active?' directory-badge-good':' directory-badge-neutral'}`}>{active&&<DirectoryIcon name={current?'neutralDot':'goodDot'}/>} {children}</span>
}
