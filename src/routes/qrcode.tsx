import { Card } from "@/components/ui/card"
import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/qrcode")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="min-h-screen bg-slate-300 flex items-center justify-center">
      <div>
        <Card className="w-full max-w-sm">
          <img src={"/image-qr-code.png"} alt="QR Code" className="w-full h-full object-cover" />
          <span className="text-slate-900 font-medium">
            Improve your front-end skills by building projects
          </span>
          <span className="text-slate-500">
            Scan the QR code to visit Frontend Mentor and take your coding skills to the next level
          </span>
        </Card>
      </div>
    </div>
  )
}
