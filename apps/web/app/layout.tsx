import { ReactNode } from "react"
import "@workspace/ui/globals.css"

type Props = {
  children: ReactNode
}

export default function RootLayout({ children }: Props) {
  return children
}
