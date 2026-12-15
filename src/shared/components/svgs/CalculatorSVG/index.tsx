type CalculatorSVGProps = React.SVGProps<SVGSVGElement>

export const CalculatorSVG = ({ ...rest }: CalculatorSVGProps) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      {...rest}
    >
      <rect
        x="4"
        y="2.5"
        width="16"
        height="19"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M8 6.75h8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M8 11h.01M12 11h.01M16 11h.01M8 14.75h.01M12 14.75h.01M16 14.75h.01M8 18.5h.01M12 18.5h.01M16 18.5h.01"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}
