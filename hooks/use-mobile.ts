import * as React from "react"

const MOBILE_BREAKPOINT = 768

export function useIsMobile() {
  // Initialize with the evaluated value on the client, or false on the server
  const [isMobile, setIsMobile] = React.useState<boolean | undefined>(() => {
     if (typeof window !== "undefined") {
         return window.innerWidth < MOBILE_BREAKPOINT;
     }
     return undefined;
  });

  React.useEffect(() => {
    const mql = window.matchMedia(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`)
    const onChange = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT)
    }
    mql.addEventListener("change", onChange)
    // Removed the synchronous setIsMobile call
    return () => mql.removeEventListener("change", onChange)
  }, [])

  return !!isMobile
}
