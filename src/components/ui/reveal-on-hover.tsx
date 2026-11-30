/* eslint-disable react-refresh/only-export-components -- compound component */
import * as React from "react"

import { cn } from "../../lib/utils"

/*
 * Reveal-on-hover card (21st.dev), with local changes:
 * - `open` / `onOpenChange` make it controllable, so it can open on a tap or
 *   click (touch screens have no hover). `revealOnHover` keeps the original
 *   hover behaviour and defaults to true.
 * - The context default is null, so using a part outside <CardHoverReveal>
 *   actually throws as intended.
 * - A `style` prop is merged with the animated transform instead of
 *   replacing it.
 * - The content is `inert` while hidden: not clickable, focusable or read out.
 */

interface CardHoverRevealContextValue {
  isHovered: boolean
  setIsHovered: (open: boolean) => void
}
const CardHoverRevealContext = React.createContext<CardHoverRevealContextValue | null>(null)
const useCardHoverRevealContext = () => {
  const context = React.useContext(CardHoverRevealContext)
  if (!context) {
    throw new Error("useCardHoverRevealContext must be used within a CardHoverRevealProvider")
  }
  return context
}

interface CardHoverRevealProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Controlled open state. Leave undefined for the original hover-only card. */
  open?: boolean
  onOpenChange?: (open: boolean) => void
  /** Open while the pointer is over the card. Defaults to true. */
  revealOnHover?: boolean
}
const CardHoverReveal = React.forwardRef<HTMLDivElement, CardHoverRevealProps>(
  ({ className, open, onOpenChange, revealOnHover = true, onMouseEnter, onMouseLeave, ...props }, ref) => {
    const [inner, setInner] = React.useState<boolean>(false)
    const isHovered = open ?? inner
    const setIsHovered = React.useCallback(
      (next: boolean) => {
        if (open === undefined) setInner(next)
        onOpenChange?.(next)
      },
      [open, onOpenChange],
    )

    return (
      <CardHoverRevealContext.Provider value={{ isHovered, setIsHovered }}>
        <div
          ref={ref}
          className={cn("relative overflow-hidden", className)}
          onMouseEnter={(e) => {
            if (revealOnHover) setIsHovered(true)
            onMouseEnter?.(e)
          }}
          onMouseLeave={(e) => {
            if (revealOnHover) setIsHovered(false)
            onMouseLeave?.(e)
          }}
          {...props}
        />
      </CardHoverRevealContext.Provider>
    )
  },
)
CardHoverReveal.displayName = "CardHoverReveal"

interface CardHoverRevealMainProps {
  initialScale?: number
  hoverScale?: number
}
const CardHoverRevealMain = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & CardHoverRevealMainProps
>(({ className, initialScale = 1, hoverScale = 1.05, style, ...props }, ref) => {
  const { isHovered } = useCardHoverRevealContext()
  return (
    <div
      ref={ref}
      className={cn("size-full transition-transform duration-300", className)}
      style={{ transform: `scale(${isHovered ? hoverScale : initialScale})`, ...style }}
      {...props}
    />
  )
})
CardHoverRevealMain.displayName = "CardHoverRevealMain"

const CardHoverRevealContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, style, ...props }, ref) => {
    const { isHovered } = useCardHoverRevealContext()
    return (
      <div
        ref={ref}
        inert={!isHovered}
        className={cn(
          "absolute inset-[auto_1.5rem_1.5rem] p-6 backdrop-blur-lg transition-all duration-500 ease-in-out",
          className,
        )}
        style={
          isHovered
            ? { translate: "0%", opacity: 1, ...style }
            : { translate: "0% 120%", opacity: 0, ...style }
        }
        {...props}
      />
    )
  },
)
CardHoverRevealContent.displayName = "CardHoverRevealContent"

export { CardHoverReveal, CardHoverRevealMain, CardHoverRevealContent, useCardHoverRevealContext }
