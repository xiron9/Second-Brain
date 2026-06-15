interface PlusIconProps{
    size?: "small" | "medium" | "large";
  
}
const sizeVariants = {
    "small": "size-2",
    "medium": "size-6",
    "large": "size-8"
}

export const PlusIcon = (props:PlusIconProps) => {
return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"  className=
{sizeVariants[props.size || "medium"]}>
  <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
</svg>
}
