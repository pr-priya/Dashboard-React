import { BaggageClaim } from "lucide-react"
const Logo = ({className}) => {
  return (
    <div className={`flex items-center gap-1 text-2xl ${className && className}`}>
      <BaggageClaim className="text-primary size-8"/>
      <h1 className="font-semibold font-Inter">
          Ecom<span className="text-primary">Vision</span>
      </h1>
    </div>
  )
}

export default Logo